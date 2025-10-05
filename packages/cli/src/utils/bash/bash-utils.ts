import type { Message } from "../../types/messages.js";

const MILLISECONDS_PER_SECOND = 1000;
export const MAX_OUTPUT_BYTES = 5_000_000; // 5MB
export const MAX_OUTPUT_CHUNKS = 1000;

export const formatTime = (date: Date): string =>
  date.toLocaleTimeString("en-US", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
  });

export const getStatusInfo = (message: Message): string | null => {
  const exitCode = message.exitCode;
  if (exitCode !== null && exitCode !== undefined) {
    return `exit ${exitCode}`;
  }

  return null;
};

export const shouldShowNoOutputMessage = (
  message: Message,
  hasOutputValue: boolean,
  isCanceled: boolean,
  isDenied?: boolean
): boolean => {
  if (message.isStreaming || hasOutputValue) {
    return false;
  }

  if (isCanceled || isDenied) {
    return true;
  }

  return true;
};

export const getExecutionTime = (message: Message): string | null => {
  if (!message.outputChunks || message.outputChunks.length === 0) {
    return null;
  }

  const sortedChunks = [...message.outputChunks].sort(
    (a, b) => a.timestamp - b.timestamp
  );

  const startTime = message.timestamp.getTime();
  const endTime = sortedChunks.at(-1)?.timestamp;
  if (!endTime) {
    return null;
  }

  const durationMs = endTime - startTime;
  const durationSeconds = Math.round(durationMs / MILLISECONDS_PER_SECOND);

  return durationSeconds > 0 ? `${durationSeconds}s` : null;
};
