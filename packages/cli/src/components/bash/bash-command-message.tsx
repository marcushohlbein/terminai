import { Box, Text } from "ink";
import Spinner from "ink-spinner";
import type { Message } from "@/types/messages.js";
import { shouldShowNoOutputMessage } from "@/utils/bash/bash-utils.js";
import BashTerminalOutput from "./bash-output.js";

type BashCommandMessageProps = {
  message: Message;
  currentMessage: Message;
  isCanceled: boolean;
  executionTime: string | null;
  statusInfo: string | null;
  hasOutputValue: boolean;
  outputChunks: Array<{ content: string; timestamp: number; isError: boolean }>;
  isExpanded: boolean;
  isMessageStreaming: boolean;
};

const getRejectionStatus = (
  isCanceled: boolean,
  isDenied: boolean,
  rejectionReason?: "user" | "permission"
) => {
  const isRejected = isCanceled || isDenied || !!rejectionReason;
  return { isRejected, rejectionReason };
};

const getStatusText = (
  isCanceled: boolean,
  rejectionReason?: "user" | "permission"
) => {
  if (isCanceled) {
    return "Canceled";
  }
  if (rejectionReason === "user") {
    return "Rejected";
  }
  if (rejectionReason === "permission") {
    return "Denied";
  }
  return null;
};

function BashCommandMessage({
  message,
  currentMessage,
  isCanceled,
  executionTime,
  statusInfo,
  hasOutputValue,
  outputChunks,
  isExpanded,
  isMessageStreaming,
}: BashCommandMessageProps) {
  const isDenied = currentMessage?.isDenied ?? false;
  const { isRejected, rejectionReason } = getRejectionStatus(
    isCanceled,
    isDenied,
    currentMessage?.rejectionReason
  );
  const statusText = getStatusText(isCanceled, rejectionReason);

  return (
    <Box flexDirection="column" marginBottom={1}>
      <Box flexDirection="row">
        <Text color={isRejected ? "red" : "yellow"}>$</Text>
        <Text> {currentMessage?.text || message.text}</Text>
        {statusInfo && <Text dimColor> {statusInfo}</Text>}
        {(executionTime || isRejected) && (
          <>
            <Text dimColor> (</Text>
            {executionTime && <Text dimColor>{executionTime}</Text>}
            {executionTime && isRejected && <Text dimColor> · </Text>}
            {statusText && <Text color="red">{statusText}</Text>}
            {isDenied && !rejectionReason && <Text color="red">Denied</Text>}
            <Text dimColor>)</Text>
          </>
        )}
      </Box>

      <Box flexDirection="row" marginLeft={3}>
        <Text>{"L"}</Text>
        <Box flexDirection="column" marginLeft={1}>
          {isMessageStreaming && !hasOutputValue && (
            <Text dimColor>
              running
              <Spinner type="simpleDots" />
            </Text>
          )}
          {hasOutputValue && (
            <BashTerminalOutput
              currentMessage={currentMessage}
              isExpanded={isExpanded}
              isMessageStreaming={isMessageStreaming}
              outputChunks={outputChunks}
            />
          )}

          {currentMessage &&
            shouldShowNoOutputMessage(
              currentMessage,
              hasOutputValue ?? false,
              isCanceled,
              isDenied
            ) && <Text dimColor>no output</Text>}
        </Box>
      </Box>
    </Box>
  );
}

export default BashCommandMessage;
