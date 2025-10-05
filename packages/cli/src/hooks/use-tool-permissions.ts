import { nanoid } from "nanoid";
import { useCallback, useRef } from "react";
import { chatActions } from "../store/chat-store.js";
import type { PermissionLevel } from "../types/permissions.js";
import {
  createPermissionPatterns,
  savePermission,
  storeSessionPermission,
} from "../utils/permissions.js";

// Standard Unix exit code for SIGINT (Ctrl+C) - indicates user cancellation
const EXIT_CODE_USER_CANCELED = 130;

type ToolPermissionConfig = {
  onExecute: (executionId: string, command: string) => void;
  onSendError: (
    executionId: string,
    message: string,
    exitCode?: number | null
  ) => void;
  onComplete: (
    executionId: string,
    exitCode: number | null,
    signal: string | null
  ) => void;
  onCreateCommandMessage?: (
    executionId: string,
    command: string,
    reason?: "user" | "permission"
  ) => void;
  toolType: string;
};

type ToolPermissionState = {
  handlePermissionResponse: (
    executionId: string,
    level: PermissionLevel
  ) => Promise<void>;
  cancelPendingExecution: (
    executionId: string,
    reason?: "user" | "permission"
  ) => void;
  registerPendingExecution: (command: string) => string;
};

export const useToolPermissions = (
  config: ToolPermissionConfig
): ToolPermissionState => {
  const {
    onExecute,
    onSendError,
    onComplete,
    onCreateCommandMessage,
    toolType,
  } = config;

  const pendingExecutionsRef = useRef<Map<string, string>>(new Map());

  const handlePermissionResponse = useCallback(
    async (executionId: string, level: PermissionLevel): Promise<void> => {
      const command = pendingExecutionsRef.current.get(executionId);
      if (!command) {
        return;
      }

      pendingExecutionsRef.current.delete(executionId);

      if (level === "never") {
        chatActions.setMessageDenied(executionId, true);
        onSendError(
          executionId,
          `Command denied by user: ${command}`,
          EXIT_CODE_USER_CANCELED
        );
        return;
      }

      const patterns = createPermissionPatterns(command, toolType);

      if (level === "session") {
        storeSessionPermission(command, level);
      } else if (level === "always") {
        for (const pattern of patterns) {
          await savePermission(pattern, level, "project");
        }
      } else if (level === "auto-run-all") {
        chatActions.setAutoRunEnabled(true);
      }

      onExecute(executionId, command);
    },
    [onExecute, onSendError, toolType]
  );

  const cancelPendingExecution = useCallback(
    (executionId: string, reason: "user" | "permission" = "user"): void => {
      const command = pendingExecutionsRef.current.get(executionId);
      pendingExecutionsRef.current.delete(executionId);

      if (command && onCreateCommandMessage) {
        onCreateCommandMessage(executionId, command, reason);
      }

      chatActions.setMessageDenied(executionId, true);
      onComplete(executionId, EXIT_CODE_USER_CANCELED, null);
    },
    [onComplete, onCreateCommandMessage]
  );

  const registerPendingExecution = useCallback((command: string): string => {
    const executionId = `exec-${nanoid()}`;
    pendingExecutionsRef.current.set(executionId, command);
    return executionId;
  }, []);

  return {
    handlePermissionResponse,
    cancelPendingExecution,
    registerPendingExecution,
  };
};
