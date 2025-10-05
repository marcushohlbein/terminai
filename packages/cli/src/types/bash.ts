import type { OutputChunk } from "./messages.js";

export type OutputSegment = {
  content: string;
  isError: boolean;
  key: string;
};

export type ProcessedChunk = {
  content: string;
  timestamp: number;
  isError: boolean;
  lines: string[];
  lineCount: number;
};

export type BashEventHandlers = {
  onOutput: (commandId: string, output: OutputChunk) => void;
  onCommandComplete: (
    commandId: string,
    exitCode: number | null,
    signal: string | null
  ) => void;
  onError: (commandId: string, error: Error) => void;
  onOutputHead?: (commandId: string, outputHead: string) => void;
};

export type BashManager = {
  executeCommand: (commandId: string, command: string) => boolean;
  cancel: () => void;
  isRunning: () => boolean;
};

export type ProcessState = {
  isCommandRunning: boolean;
  currentProcess: ReturnType<typeof Bun.spawn> | null;
  wasCanceled: boolean;
  bufferStats: { totalBytes: number; totalChunks: number };
  currentCommandId: string | null;
  abortController: AbortController | null;
};
