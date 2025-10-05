import type { OutputSegment, ProcessedChunk } from "../../types/bash.js";

const chunkCache = new Map<number, { lines: string[]; lineCount: number }>();

const TRAILING_NEWLINE_REGEX = /\n$/;

const trimTrailingNewline = (content: string): string => {
  if (content.trim() === "") {
    return content.includes("\n") ? "\n" : content;
  }

  return content.replace(TRAILING_NEWLINE_REGEX, "");
};

export const processContent = (
  content: string
): { lines: string[]; totalLines: number } => {
  if (!content) {
    return { lines: [], totalLines: 0 };
  }

  const lines = content.split("\n");
  const totalLines =
    content.endsWith("\n") && lines.length > 0
      ? lines.length - 1
      : lines.length;
  return { lines, totalLines };
};

export const clearChunkCache = (): void => {
  chunkCache.clear();
};

const getCachedProcessedChunks = (
  chunks: Array<{ content: string; timestamp: number; isError: boolean }>
): ProcessedChunk[] => {
  const sortedChunks = [...chunks].sort((a, b) => a.timestamp - b.timestamp);

  return sortedChunks.map((chunk) => {
    let cached = chunkCache.get(chunk.timestamp);

    if (!cached) {
      const lines = chunk.content.split("\n");
      const lineCount =
        chunk.content.endsWith("\n") && lines.length > 0
          ? lines.length - 1
          : lines.length;
      cached = { lines, lineCount };
      chunkCache.set(chunk.timestamp, cached);
    }

    return { ...chunk, ...cached };
  });
};

const truncateFromEnd = (
  processedChunks: ProcessedChunk[],
  maxLines: number
): OutputSegment[] => {
  let linesToShow = maxLines;
  const segments: OutputSegment[] = [];
  let segmentIndex = 0;

  for (let i = processedChunks.length - 1; i >= 0; i--) {
    const chunk = processedChunks.at(i);
    if (!chunk || linesToShow <= 0) {
      break;
    }

    if (chunk.lineCount <= linesToShow) {
      segments.unshift({
        content: trimTrailingNewline(chunk.content),
        isError: chunk.isError,
        key: `${chunk.timestamp}-${segmentIndex++}`,
      });
      linesToShow -= chunk.lineCount;
    } else {
      const partialLines = chunk.lines.slice(-linesToShow);
      segments.unshift({
        content: trimTrailingNewline(partialLines.join("\n")),
        isError: chunk.isError,
        key: `${chunk.timestamp}-partial-${segmentIndex++}`,
      });
      linesToShow = 0;
    }
  }

  return segments;
};

const truncateFromStart = (
  processedChunks: ProcessedChunk[],
  maxLines: number
): OutputSegment[] => {
  let linesToShow = maxLines;
  const segments: OutputSegment[] = [];
  let segmentIndex = 0;

  for (const chunk of processedChunks) {
    if (linesToShow <= 0) {
      break;
    }

    if (chunk.lineCount <= linesToShow) {
      segments.push({
        content: trimTrailingNewline(chunk.content),
        isError: chunk.isError,
        key: `${chunk.timestamp}-${segmentIndex++}`,
      });
      linesToShow -= chunk.lineCount;
    } else {
      const partialLines = chunk.lines.slice(0, linesToShow);
      segments.push({
        content: trimTrailingNewline(partialLines.join("\n")),
        isError: chunk.isError,
        key: `${chunk.timestamp}-partial-${segmentIndex++}`,
      });
      linesToShow = 0;
    }
  }

  return segments;
};

export const processChunksForDisplay = (
  chunks: Array<{ content: string; timestamp: number; isError: boolean }>,
  maxLines: number,
  isStreaming: boolean
): {
  segments: OutputSegment[];
  hiddenLinesCount: number;
  wasTruncated: boolean;
} => {
  const processedChunks = getCachedProcessedChunks(chunks);
  const totalLines = processedChunks.reduce(
    (sum, chunk) => sum + chunk.lineCount,
    0
  );
  const wasTruncated = totalLines > maxLines;

  if (!wasTruncated) {
    const segments: OutputSegment[] = processedChunks.map((chunk, index) => ({
      content: trimTrailingNewline(chunk.content),
      isError: chunk.isError,
      key: `${chunk.timestamp}-${index}`,
    }));

    return {
      segments,
      hiddenLinesCount: 0,
      wasTruncated: false,
    };
  }

  const segments = isStreaming
    ? truncateFromEnd(processedChunks, maxLines)
    : truncateFromStart(processedChunks, maxLines);

  return {
    segments,
    hiddenLinesCount: totalLines - maxLines,
    wasTruncated: true,
  };
};
