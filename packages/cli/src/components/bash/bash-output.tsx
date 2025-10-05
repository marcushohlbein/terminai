import { Box, Text } from "ink";
import { memo, useMemo } from "react";
import { MAX_OUTPUT_LINES } from "@/config.js";
import type { Message } from "@/types/messages.js";
import { processChunksForDisplay } from "@/utils/bash/bash-content.js";
import BashHintOutput from "./bash-hint-output.js";

const EXPANDED_OUTPUT_LINES = 100;

type outputChunk = {
  content: string;
  timestamp: number;
  isError: boolean;
};

type BashTerminalOutputProps = {
  outputChunks: outputChunk[];
  isExpanded: boolean;
  currentMessage: Message;
  isMessageStreaming: boolean;
};

const OutputSegment = memo(function Segment({
  content,
  isError,
}: {
  content: string;
  isError: boolean;
}) {
  return (
    <Text color={isError ? "red" : undefined} dimColor={!isError}>
      {content}
    </Text>
  );
});

function BashTerminalOutput({
  outputChunks,
  isExpanded,
  currentMessage,
  isMessageStreaming,
}: BashTerminalOutputProps) {
  const maxLines = isExpanded ? EXPANDED_OUTPUT_LINES : MAX_OUTPUT_LINES;

  const { segments, hiddenLinesCount, wasTruncated } = useMemo(
    () => processChunksForDisplay(outputChunks, maxLines, isMessageStreaming),
    [outputChunks, maxLines, isMessageStreaming]
  );

  if (segments.length === 0) {
    return null;
  }

  return (
    <>
      <Box flexDirection="column">
        {segments.map((segment) => (
          <OutputSegment
            content={segment.content}
            isError={segment.isError}
            key={segment.key}
          />
        ))}
      </Box>
      {currentMessage && (
        <BashHintOutput
          hiddenLinesCount={hiddenLinesCount}
          message={currentMessage}
          wasTruncated={wasTruncated}
        />
      )}
    </>
  );
}

export default BashTerminalOutput;
