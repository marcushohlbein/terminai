import { useCallback, useState } from "react";
import type {
  PendingPermission,
  PermissionLevel,
} from "../types/permissions.js";

type PermissionHandlingConfig = {
  onPermissionResponse: (
    commandId: string,
    level: PermissionLevel
  ) => Promise<void>;
  onCancelCommand: (commandId: string) => void;
};

type PermissionHandlingState = {
  pendingPermission: PendingPermission | null;
  handlePermissionRequired: (pending: PendingPermission) => void;
  handlePermissionChoice: (level: PermissionLevel) => Promise<void>;
  handleCancelPermission: () => void;
  clearPendingPermission: () => void;
};

export const usePermissionHandling = (
  config: PermissionHandlingConfig
): PermissionHandlingState => {
  const { onPermissionResponse, onCancelCommand } = config;

  const [pendingPermission, setPendingPermission] =
    useState<PendingPermission | null>(null);

  const handlePermissionRequired = useCallback((pending: PendingPermission) => {
    setPendingPermission(pending);
  }, []);

  const handlePermissionChoice = useCallback(
    async (level: PermissionLevel) => {
      if (pendingPermission) {
        await onPermissionResponse(pendingPermission.commandId, level);
        setPendingPermission(null);
      }
    },
    [pendingPermission, onPermissionResponse]
  );

  const handleCancelPermission = useCallback(() => {
    if (pendingPermission) {
      onCancelCommand(pendingPermission.commandId);
      setPendingPermission(null);
    }
  }, [pendingPermission, onCancelCommand]);

  const clearPendingPermission = useCallback(() => {
    setPendingPermission(null);
  }, []);

  return {
    pendingPermission,
    handlePermissionRequired,
    handlePermissionChoice,
    handleCancelPermission,
    clearPendingPermission,
  };
};
