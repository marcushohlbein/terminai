import { useStore } from "@nanostores/react";
import { Text } from "ink";
import { $ui, isMessageStreamingById } from "@/store/chat-store.js";
import type { Message } from "@/types/messages.js";
import BashHintTruncation from "./bash-hint-truncation.js";

type BashHintOutputProps = {
  wasTruncated: boolean;
  hiddenLinesCount: number;
  message: Message;
};

function BashHintOutput({
  wasTruncated,
  hiddenLinesCount,
  message,
}: BashHintOutputProps) {
  const isStreaming = isMessageStreamingById(message.id);
  const isExpanded = useStore($ui).outputExpanded;

  if (isStreaming && wasTruncated) {
    return <Text dimColor>... +{hiddenLinesCount} lines</Text>;
  }

  if (wasTruncated && !isExpanded && hiddenLinesCount > 0) {
    return (
      <BashHintTruncation
        hiddenLinesCount={hiddenLinesCount}
        message={message}
      />
    );
  }

  return null;
}

export default BashHintOutput;
