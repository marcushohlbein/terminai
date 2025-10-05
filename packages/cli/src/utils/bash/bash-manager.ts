import type { BashEventHandlers, ProcessState } from "../../types/bash.js";
import type { OutputChunk } from "../../types/messages.js";
import { clearChunkCache } from "./bash-content.js";
import { MAX_OUTPUT_BYTES, MAX_OUTPUT_CHUNKS } from "./bash-utils.js";

const PROCESS_KILL_TIMEOUT_MS = 100;

type StreamProcessingParams = {
  stream: ReadableStream<Uint8Array> | undefined;
  commandId: string;
  isError: boolean;
  handlers: BashEventHandlers;
  bufferStats: { totalBytes: number; totalChunks: number };
  state: ProcessState;
};

declare const Bun: typeof import("bun");
const createOutputChunk = (content: string, isError: boolean): OutputChunk => ({
  timestamp: Date.now(),
  content,
  isError,
});

const isOutputLimitExceeded = (
  bufferStats: { totalBytes: number; totalChunks: number },
  content: string
): boolean => {
  const contentBytes = Buffer.byteLength(content, "utf8");
  return (
    bufferStats.totalBytes + contentBytes > MAX_OUTPUT_BYTES ||
    bufferStats.totalChunks >= MAX_OUTPUT_CHUNKS
  );
};

const processStreamChunk = (params: {
  commandId: string;
  content: string;
  isError: boolean;
  handlers: BashEventHandlers;
  bufferStats: { totalBytes: number; totalChunks: number };
  state: ProcessState;
}): boolean => {
  const { commandId, content, isError, handlers, bufferStats, state } = params;

  if (isOutputLimitExceeded(bufferStats, content)) {
    const truncationChunk = createOutputChunk(
      "\n[Output truncated: maximum buffer size exceeded]\n",
      true
    );
    handlers.onOutput(commandId, truncationChunk);

    // Cancel the process when buffer limit is exceeded
    state.wasCanceled = true;
    if (state.abortController) {
      state.abortController.abort();
    }

    return false;
  }

  bufferStats.totalBytes += Buffer.byteLength(content, "utf8");
  bufferStats.totalChunks += 1;

  const chunk = createOutputChunk(content, isError);
  handlers.onOutput(commandId, chunk);
  return true;
};

// biome-ignore lint/complexity/noExcessiveCognitiveComplexity: Complex async stream processing logic
const processStream = async (params: StreamProcessingParams): Promise<void> => {
  const { stream, commandId, isError, handlers, bufferStats, state } = params;
  if (!stream) {
    return;
  }

  const reader = stream.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  try {
    while (true) {
      if (
        state.wasCanceled ||
        state.abortController?.signal.aborted ||
        state.currentCommandId !== commandId
      ) {
        break;
      }

      const { done, value } = await reader.read();
      if (done) {
        break;
      }

      buffer += decoder.decode(value, { stream: true });

      const lines = buffer.split("\n");
      buffer = lines.pop() || "";

      for (const line of lines) {
        if (
          state.wasCanceled ||
          state.abortController?.signal.aborted ||
          state.currentCommandId !== commandId
        ) {
          break;
        }

        const content = `${line}\n`;
        const shouldContinue = processStreamChunk({
          commandId,
          content,
          isError,
          handlers,
          bufferStats,
          state,
        });

        if (!shouldContinue) {
          return;
        }
      }
    }

    if (
      buffer &&
      !state.wasCanceled &&
      !state.abortController?.signal.aborted &&
      state.currentCommandId === commandId
    ) {
      processStreamChunk({
        commandId,
        content: buffer,
        isError,
        handlers,
        bufferStats,
        state,
      });
    }
  } finally {
    try {
      reader.releaseLock();
    } catch {
      // Reader might already be released, ignore errors
    }
  }
};

const cancelProcess = (state: ProcessState): void => {
  if (!state.isCommandRunning) {
    return;
  }

  state.wasCanceled = true;

  if (state.abortController) {
    state.abortController.abort();
  }

  if (state.currentProcess) {
    try {
      state.currentProcess.kill("SIGTERM");
      setTimeout(() => {
        if (state.currentProcess && !state.currentProcess.killed) {
          try {
            state.currentProcess.kill("SIGKILL");
          } catch {
            // Process might already be dead, ignore errors
          }
        }
      }, PROCESS_KILL_TIMEOUT_MS);
    } catch {
      // Process might already be dead, ignore errors
    }
  }
};

export const createBashManager = (
  handlers: BashEventHandlers,
  workingDirectory?: string
) => {
  const cwd = workingDirectory || process.cwd();

  const state: ProcessState = {
    isCommandRunning: false,
    currentProcess: null,
    wasCanceled: false,
    bufferStats: { totalBytes: 0, totalChunks: 0 },
    currentCommandId: null,
    abortController: null,
  };

  const resetState = (): void => {
    if (state.abortController && !state.abortController.signal.aborted) {
      state.abortController.abort();
    }

    // Clear chunk cache when command completes/cancels
    clearChunkCache();

    if (state.currentProcess) {
      try {
        if (!state.currentProcess.killed) {
          state.currentProcess.kill("SIGKILL");
        }
      } catch {
        // Process might already be dead, ignore errors
      }
    }

    state.isCommandRunning = false;
    state.currentProcess = null;
    state.currentCommandId = null;
    state.wasCanceled = false;
    state.bufferStats.totalBytes = 0;
    state.bufferStats.totalChunks = 0;
    state.abortController = null;
  };

  const handleProcessCompletion = (params: {
    subprocess: ReturnType<typeof Bun.spawn>;
    commandId: string;
    eventHandlers: BashEventHandlers;
    processState: ProcessState;
  }): void => {
    const { subprocess, commandId, eventHandlers, processState } = params;

    const exitCode = subprocess.exitCode;
    const signal = subprocess.signalCode;

    resetState();

    const finalSignal = processState.wasCanceled ? "SIGINT" : signal;
    eventHandlers.onCommandComplete(commandId, exitCode, finalSignal);
  };

  const handleProcessCancellation = (params: {
    commandId: string;
    eventHandlers: BashEventHandlers;
    processState: ProcessState;
  }): void => {
    const { commandId, eventHandlers, processState } = params;

    const wasCanceled = processState.wasCanceled;

    resetState();

    const exitCode = processState.currentProcess?.exitCode ?? null;
    const signal = processState.currentProcess?.signalCode ?? null;
    const finalSignal = wasCanceled ? "SIGINT" : signal;
    eventHandlers.onCommandComplete(commandId, exitCode, finalSignal);
  };

  const handleProcessError = (params: {
    error: unknown;
    commandId: string;
    eventHandlers: BashEventHandlers;
    processState: ProcessState;
  }): void => {
    const { error, commandId, eventHandlers, processState } = params;

    resetState();

    if (processState.wasCanceled) {
      eventHandlers.onCommandComplete(commandId, null, "SIGINT");
    } else {
      eventHandlers.onError(
        commandId,
        error instanceof Error ? error : new Error(String(error))
      );
    }
  };

  const executeProcessAsync = async (params: {
    subprocess: ReturnType<typeof Bun.spawn>;
    commandId: string;
    abortController: AbortController;
    eventHandlers: BashEventHandlers;
    processState: ProcessState;
  }): Promise<void> => {
    const {
      subprocess,
      commandId,
      abortController,
      eventHandlers,
      processState,
    } = params;

    try {
      const streams = [
        { stream: subprocess.stdout, isError: false },
        { stream: subprocess.stderr, isError: true },
      ] as const;

      const streamPromises = streams.map(({ stream, isError }) =>
        processStream({
          stream: stream as ReadableStream<Uint8Array> | undefined,
          commandId,
          isError,
          handlers: eventHandlers,
          bufferStats: processState.bufferStats,
          state: processState,
        })
      );

      await Promise.allSettled([...streamPromises, subprocess.exited]);

      if (
        processState.wasCanceled ||
        abortController.signal.aborted ||
        processState.currentCommandId !== commandId
      ) {
        handleProcessCancellation({
          commandId,
          eventHandlers,
          processState,
        });
        return;
      }

      handleProcessCompletion({
        subprocess,
        commandId,
        eventHandlers,
        processState,
      });
    } catch (error) {
      if (processState.currentCommandId !== commandId) {
        return;
      }

      handleProcessError({
        error,
        commandId,
        eventHandlers,
        processState,
      });
    }
  };

  const executeCommand = (commandId: string, command: string): boolean => {
    if (state.isCommandRunning) {
      handlers.onError(
        commandId,
        new Error("Another command is already running")
      );
      return false;
    }

    try {
      const abortController = new AbortController();
      state.abortController = abortController;

      state.isCommandRunning = true;
      state.currentCommandId = commandId;
      state.wasCanceled = false;
      state.bufferStats.totalBytes = 0;
      state.bufferStats.totalChunks = 0;

      const subprocess = Bun.spawn({
        cmd: ["sh", "-c", command],
        cwd,
        env: {
          ...process.env,
          TERM: "dumb",
          NO_COLOR: "1",
        },
        stdout: "pipe",
        stderr: "pipe",
        signal: abortController.signal,
      });

      state.currentProcess = subprocess;

      executeProcessAsync({
        subprocess,
        commandId,
        abortController,
        eventHandlers: handlers,
        processState: state,
      });

      return true;
    } catch (error) {
      resetState();
      handlers.onError(
        commandId,
        error instanceof Error ? error : new Error(String(error))
      );
      return false;
    }
  };

  const cancel = (): void => {
    cancelProcess(state);
  };

  const isRunning = (): boolean => state.isCommandRunning;

  return {
    executeCommand,
    cancel,
    isRunning,
  };
};
