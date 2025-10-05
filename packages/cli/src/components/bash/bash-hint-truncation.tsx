import { useStore } from "@nanostores/react";
import { Text } from "ink";
import { $ui, isMessageStreamingById } from "@/store/chat-store.js";
import type { Message } from "@/types/messages.js";

type BashHintTruncationProps = {
  hiddenLinesCount: number;
  message: Message;
};

function BashHintTruncation({
  hiddenLinesCount,
  message,
}: BashHintTruncationProps) {
  const isExpanded = useStore($ui).outputExpanded;
  const isMessageStreaming = isMessageStreamingById(message.id);

  if (isMessageStreaming) {
    return <Text dimColor>... +{hiddenLinesCount} lines</Text>;
  }

  if (!isExpanded) {
    return (
      <Text dimColor>... +{hiddenLinesCount} lines · ctrl+o to expand</Text>
    );
  }
  return null;
}

export default BashHintTruncation;
