import { Box, Text } from "ink";
import type { Message } from "@/types/messages.js";

type BashDefaultMessageProps = {
  message: Message;
  formattedTime: string;
};

function BashDefaultMessage({
  message,
  formattedTime,
}: BashDefaultMessageProps) {
  return (
    <Box marginBottom={1}>
      <Box width={12}>
        <Text color="gray" dimColor>
          [{formattedTime}]
        </Text>
      </Box>
      <Box marginLeft={1}>
        <Text bold color="yellow">
          Bash:
        </Text>
      </Box>
      <Box marginLeft={1}>
        <Text>{message.text}</Text>
      </Box>
    </Box>
  );
}

export default BashDefaultMessage;
