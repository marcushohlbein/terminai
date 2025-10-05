import { Box, Text } from "ink";
import Spinner from "ink-spinner";
import { memo } from "react";
import { useUiState } from "@/hooks/use-ui-state";

function Info() {
  const { statusInfo } = useUiState(false, false);

  return (
    <Box flexDirection="column" padding={1}>
      <Box flexDirection="row" gap={1}>
        <Text bold color="white">
          terminai
        </Text>
        <Text dimColor>v0.1.0</Text>
      </Box>
      <Box flexDirection="row" gap={1}>
        <Text dimColor>{statusInfo.shortCwd}</Text>
        {statusInfo.gitInfo.isRepo && statusInfo.gitInfo.branch && (
          <Text dimColor>· {statusInfo.gitInfo.branch}</Text>
        )}
        {statusInfo.isLoading && (
          <Text dimColor>
            (<Spinner type="simpleDots" />)
          </Text>
        )}
      </Box>
    </Box>
  );
}

export default memo(Info);
