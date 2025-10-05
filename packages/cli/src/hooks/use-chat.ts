import { useStore } from "@nanostores/react";
import { useCallback, useMemo, useRef } from "react";
import {
  $execution,
  $messages,
  $ui,
  chatActions,
} from "../store/chat-store.js";
import type { Message } from "../types/messages.js";
import type {
  PendingPermission,
  PermissionLevel,
} from "../types/permissions.js";
import {
  calculateResponseDelay,
  createBotMessage,
  createUserMessage,
  getResponse,
} from "../utils/chat.js";
import { useBash } from "./use-bash.js";
import { usePermissionHandling } from "./use-permission.js";

type ChatState = {
  messages: Message[];
  isTyping: boolean;
  isBashExecuting: boolean;
  bashMode: boolean;

  sendMessage: (text: string) => void;
  stopMessageResponse: () => void;

  executeBashCommand: (command: string) => void;
  stopCommand: () => void;

  setBashMode: (bashMode: boolean) => void;
  toggleBashMode: () => void;

  bashExecution: ReturnType<typeof useBash>["bashExecution"];

  pendingPermission: PendingPermission | null;
  onPermissionChoice: (level: PermissionLevel) => void;
  onCancelPermission: () => void;
};

export const useChat = (): ChatState => {
  const messages = useStore($messages);
  const ui = useStore($ui);
  const execution = useStore($execution);

  const isTyping = execution.isTyping;
  const bashMode = ui.bashMode;
  const isBashExecuting = execution.isBashExecuting;

  const responseTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const stopMessageResponse = useCallback(() => {
    if (responseTimeoutRef.current) {
      clearTimeout(responseTimeoutRef.current);
      responseTimeoutRef.current = null;
    }
    chatActions.setTyping(false);
  }, []);

  const sendMessage = useCallback((text: string) => {
    if (!text.trim()) {
      return;
    }

    const userMessage = createUserMessage(text);
    chatActions.addMessage(userMessage);
    chatActions.setTyping(true);

    const delay = calculateResponseDelay();
    responseTimeoutRef.current = setTimeout(() => {
      const botResponse = getResponse();
      const botMessage = createBotMessage(botResponse);
      chatActions.addMessage(botMessage);
      chatActions.setTyping(false);
      responseTimeoutRef.current = null;
    }, delay);
  }, []);

  // Use chat actions directly instead of unnecessary wrappers
  const setBashMode = chatActions.setBashMode;
  const toggleBashMode = chatActions.toggleBashMode;

  let bashInstance: ReturnType<typeof useBash> | null = null;

  const permissionHandling = usePermissionHandling({
    onPermissionResponse: async (commandId: string, level: PermissionLevel) => {
      if (bashInstance) {
        await bashInstance.handlePermissionResponse(commandId, level);
      }
    },
    onCancelCommand: (commandId: string) => {
      if (bashInstance) {
        bashInstance.cancelPendingCommand(commandId);
      }
    },
  });

  const bash = useBash({
    onPermissionRequired: permissionHandling.handlePermissionRequired,
  });

  bashInstance = bash;

  const chatState = useMemo(
    () => ({
      messages,
      isTyping,
      isBashExecuting,
      bashMode,

      sendMessage,
      stopMessageResponse,

      executeBashCommand: bash.executeBashCommand,
      stopCommand: bash.stopCommand,

      setBashMode,
      toggleBashMode,

      bashExecution: bash.bashExecution,

      pendingPermission: permissionHandling.pendingPermission,
      onPermissionChoice: permissionHandling.handlePermissionChoice,
      onCancelPermission: permissionHandling.handleCancelPermission,
    }),
    [
      messages,
      isTyping,
      isBashExecuting,
      bashMode,
      sendMessage,
      stopMessageResponse,
      bash.executeBashCommand,
      bash.stopCommand,
      bash.bashExecution,
      setBashMode,
      toggleBashMode,
      permissionHandling.pendingPermission,
      permissionHandling.handlePermissionChoice,
      permissionHandling.handleCancelPermission,
    ]
  );

  return chatState;
};
