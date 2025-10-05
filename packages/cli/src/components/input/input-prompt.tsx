import { useStore } from "@nanostores/react";
import { Box, Text, useInput } from "ink";
import { useInput as useCustomInput } from "../../hooks/use-input.js";
import { $uiState } from "../../store/chat-store.js";
import { $inputConfig, $inputHandlers } from "../../store/input-store.js";
import type {
  PendingPermission,
  PermissionLevel,
} from "../../types/permissions.js";
import ExitHint from "../exit-hint.js";
import PermissionPrompt from "../permission-prompt.js";
import InputContent from "./input-content.js";
import InputHintMode from "./input-hint-mode.js";
import InputLoadingIndicator from "./input-loading-indicator.js";

function InputPrompt() {
  const handlers = useStore($inputHandlers);
  const uiState = useStore($uiState);
  const {
    bashMode = false,
    isBashExecuting = false,
    isTyping = false,
    pendingPermission,
  } = useStore($inputConfig);

  const { onPermissionChoice, onCancelPermission } = handlers;

  const inputHandler = useCustomInput({
    ...handlers,
    focus: true,
    disabled: uiState.isInputBlocked,
    bashMode,
    isTyping,
    isBashExecuting,
  });

  const isNotBlocked = !uiState.isInputBlocked;
  const hasNoPermissionPrompt = !pendingPermission;
  const shouldAcceptInput = isNotBlocked && hasNoPermissionPrompt;
  const isActive = isBashExecuting || isTyping || shouldAcceptInput;

  useInput(inputHandler.processKeyInput, {
    isActive,
  });

  const hasPermissionPrompt =
    pendingPermission && onPermissionChoice && onCancelPermission;

  if (hasPermissionPrompt) {
    return (
      <PermissionPromptContent
        onCancelPermission={onCancelPermission}
        onPermissionChoice={onPermissionChoice}
        pendingPermission={pendingPermission}
      />
    );
  }

  if (uiState.outputExpanded) {
    return (
      <Box
        borderBottom={false}
        borderColor="grey"
        borderLeft={false}
        borderRight={false}
        borderStyle="single"
        borderTop
        flexGrow={1}
        marginX={1}
        paddingX={2}
      >
        <Text dimColor>ctrl+o to collapse output</Text>
      </Box>
    );
  }

  return (
    <NormalInputContent
      bashMode={bashMode}
      borderColor={uiState.borderColor}
      ctrlcPressed={uiState.ctrlcPressed}
      focus={true}
      inputHandler={inputHandler}
      isBashExecuting={isBashExecuting}
      promptColor={uiState.promptColor}
      promptSymbol={uiState.promptSymbol}
    />
  );
}

function PermissionPromptContent({
  pendingPermission,
  onCancelPermission,
  onPermissionChoice,
}: {
  pendingPermission: PendingPermission | null;
  onCancelPermission?: () => void;
  onPermissionChoice?: (level: PermissionLevel) => void;
}) {
  if (!(pendingPermission && onPermissionChoice && onCancelPermission)) {
    return null;
  }

  return (
    <Box flexDirection="column">
      <PermissionPrompt
        onCancel={onCancelPermission}
        onSelect={onPermissionChoice}
        pendingCommand={pendingPermission}
      />
    </Box>
  );
}

function NormalInputContent({
  isBashExecuting,
  bashMode,
  borderColor,
  promptColor,
  promptSymbol,
  focus,
  inputHandler,
  ctrlcPressed,
}: {
  isBashExecuting: boolean;
  bashMode: boolean;
  borderColor: string;
  promptColor: string;
  promptSymbol: string;
  focus: boolean;
  inputHandler: ReturnType<typeof useCustomInput>;
  ctrlcPressed: boolean;
}) {
  return (
    <Box flexDirection="column">
      <Box flexDirection="row" height={1} justifyContent="space-between">
        <Box flexDirection="row" gap={1} paddingLeft={1}>
          <InputLoadingIndicator isBashExecuting={isBashExecuting} />
        </Box>
        <Box flexDirection="row" gap={1} marginX={1}>
          <InputHintMode bashMode={bashMode} />
        </Box>
      </Box>
      <Box borderColor={borderColor} borderStyle="round" paddingX={1}>
        <Text color={promptColor}>{promptSymbol}</Text>
        <Box flexDirection="row" flexGrow={1}>
          <InputContent focus={focus} inputHandler={inputHandler} />
        </Box>
      </Box>
      <Box flexDirection="row" marginX={1}>
        {ctrlcPressed && <ExitHint />}
      </Box>
    </Box>
  );
}

export default InputPrompt;
