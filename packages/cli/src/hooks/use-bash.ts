import { useCallback, useRef } from "react";
import type { BashManager } from "@/types/bash.js";
import { chatActions } from "../store/chat-store.js";
import type { Message, OutputChunk } from "../types/messages.js";
import type {
  PendingPermission,
  PermissionLevel,
} from "../types/permissions.js";
import { createBashManager } from "../utils/bash/bash-manager.js";
import { useBashOutput } from "./use-bash-output.js";
import { useToolPermissions } from "./use-tool-permissions.js";

type BashConfig = {
  onPermissionRequired?: (pending: PendingPermission) => void;
};

type BashState = {
  executeBashCommand: (command: string) => void;
  stopCommand: () => void;

  handlePermissionResponse: (commandId: string, level: PermissionLevel) => void;
  cancelPendingCommand: (commandId: string) => void;

  isBashRunning: boolean;
  currentCommandId: string | null;

  bashExecution: {
    executeCommand: (command: string) => string;
    stopCurrentCommand: () => void;
    handlePermissionResponse: (
      commandId: string,
      level: PermissionLevel
    ) => void;
    cancelPendingCommand: (commandId: string) => void;
    isRunning: boolean;
    currentCommandId: string | null;
  };
};

const createCommandMessage = (
  commandId: string,
  command: string,
  rejectionReason?: "user" | "permission"
): Message => ({
  id: commandId,
  text: command,
  timestamp: new Date(),
  sender: "bash",
  type: "command",
  isStreaming: true,
  exitCode: null,
  signal: null,
  outputChunks: [],
  rejectionReason,
});

export const useBash = (config: BashConfig): BashState => {
  const { onPermissionRequired } = config;

  if (onPermissionRequired) {
    // Future implementation
  }

  const bashStateRef = useRef({
    isRunning: false,
    currentCommandId: null as string | null,
  });

  const bashManagerRef = useRef<BashManager | null>(null);
  const currentCommandRef = useRef<string>("");

  const handleBashCommand = useCallback((message: Message) => {
    chatActions.addMessage(message);
  }, []);

  const executeCommand = useCallback(
    (commandId: string, command: string): boolean => {
      const commandMessage = createCommandMessage(commandId, command);

      currentCommandRef.current = command;

      bashStateRef.current.isRunning = true;
      bashStateRef.current.currentCommandId = commandId;
      chatActions.setBashExecuting(true);
      handleBashCommand(commandMessage);

      const manager = bashManagerRef.current;
      if (!manager) {
        bashStateRef.current.isRunning = false;
        bashStateRef.current.currentCommandId = null;
        chatActions.setBashExecuting(false);
        return false;
      }

      try {
        const executionSuccess = manager.executeCommand(commandId, command);
        if (!executionSuccess) {
          bashStateRef.current.isRunning = false;
          bashStateRef.current.currentCommandId = null;
          chatActions.setBashExecuting(false);
        }
        return executionSuccess;
      } catch {
        bashStateRef.current.isRunning = false;
        bashStateRef.current.currentCommandId = null;
        chatActions.setBashExecuting(false);
        return false;
      }
    },
    [handleBashCommand]
  );

  const bashOutput = useBashOutput({
    onOutput: (commandId: string, chunks: OutputChunk[]) => {
      chatActions.setOutputChunks(commandId, chunks);
    },
    onComplete: (
      commandId: string,
      exitCode: number | null,
      signal: string | null
    ) => {
      chatActions.updateMessage(commandId, {
        isStreaming: false,
        exitCode,
        signal,
      });
    },
  });

  const executionPermissions = useToolPermissions({
    onExecute: (commandId: string, command: string) => {
      executeCommand(commandId, command);
    },
    onSendError: bashOutput.sendErrorOutput,
    onComplete: bashOutput.handleComplete,
    onCreateCommandMessage: (
      commandId: string,
      command: string,
      reason?: "user" | "permission"
    ) => {
      const commandMessage = createCommandMessage(commandId, command, reason);
      handleBashCommand(commandMessage);
    },
    toolType: "Bash",
  });

  if (!bashManagerRef.current) {
    bashManagerRef.current = createBashManager({
      onOutput: (commandId: string, chunk: OutputChunk) => {
        bashOutput.handleOutput(commandId, chunk);
      },
      onCommandComplete: (
        commandId: string,
        exitCode: number | null,
        signal: string | null
      ) => {
        bashOutput.handleComplete(commandId, exitCode, signal);
        bashStateRef.current.isRunning = false;
        bashStateRef.current.currentCommandId = null;
        chatActions.setBashExecuting(false);
        bashOutput.cleanup(commandId);
      },
      onError: (commandId: string, error: Error) => {
        bashOutput.sendErrorOutput(commandId, `Error: ${error.message}`);
        bashStateRef.current.isRunning = false;
        bashStateRef.current.currentCommandId = null;
        chatActions.setBashExecuting(false);
        bashOutput.cleanup(commandId);
      },
      onOutputHead: (commandId: string, outputHead: string) => {
        chatActions.setOutputHead(commandId, outputHead);
      },
    });
  }

  const executeCommandWithPermission = useCallback(
    (command: string): string => {
      // In bash mode, execute commands directly without permission checks
      // Permission system is disabled for bash mode as users are responsible for their own commands
      const commandId = executionPermissions.registerPendingExecution(command);
      executeCommand(commandId, command);
      return commandId;
    },
    [executionPermissions, executeCommand]
  );

  const stopCurrentCommand = useCallback(() => {
    if (bashManagerRef.current) {
      bashManagerRef.current.cancel();
    }
  }, []);

  const executeBashCommand = useCallback(
    (command: string) => {
      executeCommandWithPermission(command);
    },
    [executeCommandWithPermission]
  );

  const stopCommand = useCallback(() => {
    stopCurrentCommand();
  }, [stopCurrentCommand]);

  const cancelPendingCommand = useCallback(
    (commandId: string) => {
      executionPermissions.cancelPendingExecution(commandId);
    },
    [executionPermissions]
  );

  const bashExecution = {
    executeCommand: executeCommandWithPermission,
    stopCurrentCommand,
    handlePermissionResponse: executionPermissions.handlePermissionResponse,
    cancelPendingCommand,
    get isRunning() {
      return bashStateRef.current.isRunning;
    },
    get currentCommandId() {
      return bashStateRef.current.currentCommandId;
    },
  };

  return {
    executeBashCommand,
    stopCommand,
    handlePermissionResponse: executionPermissions.handlePermissionResponse,
    cancelPendingCommand: executionPermissions.cancelPendingExecution,
    isBashRunning: bashStateRef.current.isRunning,
    currentCommandId: bashStateRef.current.currentCommandId,

    bashExecution,
  };
};
