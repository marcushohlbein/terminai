import { Box, Text } from "ink";
import Spinner from "ink-spinner";

type InputLoadingIndicatorProps = {
  isBashExecuting?: boolean;
};

function InputLoadingIndicator({
  isBashExecuting = false,
}: InputLoadingIndicatorProps) {
  if (isBashExecuting) {
    return (
      <Box flexDirection="row" gap={1}>
        <Spinner type="dots" />
        <Text bold color="blue">
          executing
        </Text>
        <Text dimColor> (esc to cancel)</Text>
      </Box>
    );
  }
  return null;
}

export default InputLoadingIndicator;
