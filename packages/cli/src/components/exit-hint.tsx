import { Box, Text } from "ink";

type ExitHintProps = {
  paddingLeft?: number;
};

function ExitHint({ paddingLeft = 0 }: ExitHintProps) {
  return (
    <Box flexDirection="row" paddingLeft={paddingLeft}>
      <Text dimColor>Press ctrl+c again to exit</Text>
    </Box>
  );
}

export default ExitHint;
