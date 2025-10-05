import { useStore } from "@nanostores/react";
import { $messages, $ui } from "@/store/chat-store.js";
import type { Message } from "@/types/messages.js";
import {
  formatTime,
  getExecutionTime,
  getStatusInfo,
} from "@/utils/bash/bash-utils.js";
import BashCommandMessage from "./bash-command-message.js";
import BashDefaultMessage from "./bash-default-message.js";

type BashMessageProps = {
  message: Message;
};

function BashMessage({ message }: BashMessageProps) {
  const messages = useStore($messages);
  const isExpanded = useStore($ui).outputExpanded;
  const isMessageStreaming = (() => {
    const msg = messages.find((m) => m.id === message.id);
    return Boolean(msg?.isStreaming && msg.sender === "bash");
  })();

  const currentMessage = messages.find((m: Message) => m.id === message.id);

  if (!currentMessage) {
    return null;
  }

  const isCanceled =
    (currentMessage?.signal === "SIGINT" ||
      currentMessage?.signal === "SIGTERM") ??
    false;

  const executionTime = currentMessage
    ? getExecutionTime(currentMessage)
    : null;

  const statusInfo = getStatusInfo(currentMessage);

  const hasOutputValue = Boolean(
    currentMessage?.outputChunks && currentMessage.outputChunks.length > 0
  );

  const outputChunks = currentMessage?.outputChunks || [];

  const effectiveIsExpanded = isExpanded && !isMessageStreaming;

  if (currentMessage.type === "command") {
    return (
      <BashCommandMessage
        currentMessage={currentMessage}
        executionTime={executionTime}
        hasOutputValue={hasOutputValue}
        isCanceled={isCanceled}
        isExpanded={effectiveIsExpanded}
        isMessageStreaming={isMessageStreaming}
        message={message}
        outputChunks={outputChunks}
        statusInfo={statusInfo}
      />
    );
  }

  if (currentMessage.type === "output") {
    return null;
  }

  const formattedTime = formatTime(currentMessage.timestamp);
  return (
    <BashDefaultMessage
      formattedTime={formattedTime}
      message={currentMessage}
    />
  );
}

export default BashMessage;
