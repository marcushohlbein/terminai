import { Box, Text, useInput } from "ink";
import SelectInput from "ink-select-input";
import { memo } from "react";
import type {
  PendingPermission,
  PermissionChoice,
  PermissionLevel,
} from "../types/permissions.js";
import {
  createPermissionPatterns,
  extractCommandPrefixFromWildcard,
} from "../utils/permissions.js";

type PermissionPromptProps = {
  pendingCommand: PendingPermission;
  onSelect: (level: PermissionLevel) => void;
  onCancel: () => void;
};

const createPermissionChoices = (
  command: string,
  isBashMode?: boolean
): PermissionChoice[] => {
  const permissionPatterns = createPermissionPatterns(command);

  const commandParts = permissionPatterns
    .map((pattern) => extractCommandPrefixFromWildcard(pattern))
    .filter((cmd): cmd is string => cmd !== null);

  const choices: PermissionChoice[] = [
    {
      label: "Run (r)",
      value: "once",
    },
    {
      label: "Reject (esc/ctrl+c)",
      value: "never",
    },
  ];

  if (commandParts.length === 1) {
    choices.push({
      label: `Add Bash(${commandParts[0]}:*) to allowlist (tab)`,
      value: "always",
    });
  } else {
    const patternList = commandParts.map((cmd) => `Bash(${cmd}:*)`).join(", ");
    choices.push({
      label: `Add ${patternList} to allowlist (tab)`,
      value: "always",
    });
  }

  if (!isBashMode) {
    choices.push({
      label: "Enable auto-run for all commands (shift+tab)",
      value: "auto-run-all",
    });
  }

  return choices;
};

/**
 * Permission prompt component that replaces the input when permission is needed
 */
function PermissionPrompt({
  pendingCommand,
  onSelect,
  onCancel,
}: PermissionPromptProps) {
  const choices = createPermissionChoices(
    pendingCommand.command,
    pendingCommand.isBashMode
  );

  const handleSelect = (item: PermissionChoice) => {
    if (item.value === "never") {
      onCancel();
    } else {
      onSelect(item.value);
    }
  };

  useInput((input, key) => {
    if (key.escape || (key.ctrl && input === "c")) {
      onCancel();
    } else if (input === "r") {
      onSelect("once");
    } else if (key.tab && key.shift) {
      onSelect("auto-run-all");
    } else if (key.tab) {
      onSelect("always");
    }
  });

  return (
    <Box
      borderColor="yellow"
      borderStyle="round"
      flexDirection="column"
      paddingX={1}
      paddingY={1}
    >
      <Box marginBottom={1}>
        <Text color="yellow">Bash command</Text>
      </Box>

      <Box marginBottom={1} marginLeft={2}>
        <Text dimColor>{pendingCommand.command}</Text>
      </Box>

      <Box marginBottom={1}>
        <Text color="cyan">How do you want to proceed?</Text>
      </Box>

      <SelectInput
        itemComponent={({
          isSelected,
          label,
        }: {
          isSelected?: boolean;
          label: string;
        }) => (
          <Box>
            <Text bold={isSelected} color={isSelected ? "white" : "gray"}>
              {label}
            </Text>
          </Box>
        )}
        items={choices}
        onSelect={handleSelect}
      />
    </Box>
  );
}

export default memo(PermissionPrompt);
