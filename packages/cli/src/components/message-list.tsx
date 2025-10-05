import Markdown from "@inkkit/ink-markdown";
import { useStore } from "@nanostores/react";
import { Box, Text } from "ink";
import { $messages } from "../store/chat-store.js";
import type { Message } from "../types/messages.js";
import BashMessage from "./bash/bash-message.js";

type MessageItemProps = {
  message: Message;
};

type MessageListProps = {
  isTyping?: boolean;
};

function MessageItem({ message }: MessageItemProps) {
  if (message.sender === "bash") {
    return <BashMessage message={message} />;
  }

  return (
    <Box marginBottom={1}>
      {message.sender === "user" ? (
        <Box borderColor="white" borderStyle="round" paddingX={1} width="100%">
          <Markdown>{message.text}</Markdown>
        </Box>
      ) : (
        // <Markdown>{indentText(message.text, "  ")}</Markdown>
        <Box paddingX={2} width="100%">
          <Markdown>{message.text}</Markdown>
        </Box>
      )}
    </Box>
  );
}

function MessageList({ isTyping }: MessageListProps) {
  const messages = useStore($messages);

  return (
    <Box flexDirection="column" flexGrow={1} paddingX={1} paddingY={1}>
      {messages.map((message) => (
        <MessageItem key={message.id} message={message} />
      ))}
      {isTyping && (
        <Box marginBottom={1} paddingLeft={1}>
          <Text color="gray" dimColor>
            ...
          </Text>
        </Box>
      )}
    </Box>
  );
}

export default MessageList;
