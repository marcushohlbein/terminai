import { useCallback, useRef } from "react";
import type { OutputChunk } from "../types/messages.js";

type BashOutputConfig = {
  onOutput: (commandId: string, chunks: OutputChunk[]) => void;
  onComplete: (
    commandId: string,
    exitCode: number | null,
    signal: string | null
  ) => void;
};

type BashOutputState = {
  handleOutput: (commandId: string, chunk: OutputChunk) => void;
  handleComplete: (
    commandId: string,
    exitCode: number | null,
    signal: string | null
  ) => void;
  sendErrorOutput: (
    commandId: string,
    message: string,
    exitCode?: number | null
  ) => void;
  cleanup: (commandId: string) => void;
};

const createErrorChunk = (message: string): OutputChunk => ({
  timestamp: Date.now(),
  content: `${message}\n`,
  isError: true,
});

export const useBashOutput = (config: BashOutputConfig): BashOutputState => {
  const { onOutput, onComplete } = config;

  const outputBufferRef = useRef<Map<string, OutputChunk[]>>(new Map());

  const handleOutput = useCallback(
    (commandId: string, chunk: OutputChunk) => {
      const buffer = outputBufferRef.current.get(commandId) || [];
      buffer.push(chunk);
      outputBufferRef.current.set(commandId, buffer);
      onOutput(commandId, [...buffer]);
    },
    [onOutput]
  );

  const handleComplete = useCallback(
    (commandId: string, exitCode: number | null, signal: string | null) => {
      onComplete(commandId, exitCode, signal);
    },
    [onComplete]
  );

  const sendErrorOutput = useCallback(
    (commandId: string, message: string, exitCode: number | null = null) => {
      const errorChunk = createErrorChunk(message);
      outputBufferRef.current.set(commandId, [errorChunk]);
      onOutput(commandId, [errorChunk]);
      onComplete(commandId, exitCode, null);
    },
    [onOutput, onComplete]
  );

  const cleanup = useCallback((commandId: string) => {
    outputBufferRef.current.delete(commandId);
  }, []);

  return {
    handleOutput,
    handleComplete,
    sendErrorOutput,
    cleanup,
  };
};
