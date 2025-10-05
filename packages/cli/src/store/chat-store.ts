import { atom, computed, map } from "nanostores";
import type { Message, OutputChunk } from "../types/messages.js";
import { findItemById, updateItemById } from "../utils/array-helpers.js";
import type { GitInfo } from "../utils/git.js";

type StatusInfo = {
  cwd: string;
  shortCwd: string;
  gitInfo: GitInfo;
  isLoading: boolean;
};

type ExecutionTimerState = {
  seconds: number;
  isActive: boolean;
};

type UiState = {
  bashMode: boolean;
  outputExpanded: boolean;
  autoRunEnabled: boolean;
  ctrlcPressed: boolean;
};

type ExecutionState = {
  isBashExecuting: boolean;
  isTyping: boolean;
};

export const $messages = atom<Message[]>([]);

export const $ui = map<UiState>({
  bashMode: false,
  outputExpanded: false,
  autoRunEnabled: false,
  ctrlcPressed: false,
});

export const $execution = map<ExecutionState>({
  isBashExecuting: false,
  isTyping: false,
});

export const $timerState = atom<ExecutionTimerState>({
  seconds: 0,
  isActive: false,
});

export const $gitStatus = atom<GitInfo>({
  branch: null,
  isRepo: false,
});

export const $statusInfo = atom<StatusInfo>({
  cwd: process.cwd(),
  shortCwd: process.cwd().replace("~", ""),
  gitInfo: { branch: "", isRepo: false },
  isLoading: true,
});

export const $isInputBlocked = computed(
  $execution,
  (execution): boolean => execution.isTyping
);

export const isMessageStreamingById = (messageId: string): boolean => {
  const messages = $messages.get();
  const execution = $execution.get();
  const message = findItemById(messages, messageId);
  return Boolean(
    message?.isStreaming &&
      message.sender === "bash" &&
      execution.isBashExecuting
  );
};

export const chatActions = {
  addMessage: (message: Message) => {
    $messages.set([...$messages.get(), message]);
  },

  updateMessage: (id: string, updates: Partial<Message>) => {
    const updatedMessages = updateItemById($messages.get(), id, updates);
    if (updatedMessages) {
      $messages.set(updatedMessages);
    }
  },

  setMessageDenied: (id: string, isDenied: boolean) => {
    chatActions.updateMessage(id, { isDenied });
  },

  setOutputChunks: (id: string, chunks: OutputChunk[]) => {
    chatActions.updateMessage(id, { outputChunks: chunks });
  },

  setOutputHead: (id: string, outputHead: string) => {
    chatActions.updateMessage(id, { outputHead });
  },

  setTyping: (isTyping: boolean) => {
    $execution.setKey("isTyping", isTyping);
  },

  setBashMode: (bashMode: boolean) => {
    $ui.setKey("bashMode", bashMode);
  },

  toggleBashMode: () => {
    $ui.setKey("bashMode", !$ui.get().bashMode);
  },

  toggleOutputExpanded: () => {
    $ui.setKey("outputExpanded", !$ui.get().outputExpanded);
  },

  toggleAutoRun: () => {
    $ui.setKey("autoRunEnabled", !$ui.get().autoRunEnabled);
  },

  setAutoRunEnabled: (enabled: boolean) => {
    $ui.setKey("autoRunEnabled", enabled);
  },

  setCtrlcPressed: (pressed: boolean) => {
    $ui.setKey("ctrlcPressed", pressed);
  },

  setBashExecuting: (isExecuting: boolean) => {
    $execution.setKey("isBashExecuting", isExecuting);
  },

  clearMessages: () => {
    $messages.set([]);
  },

  updateUi: (updates: Partial<UiState>) => {
    $ui.set({ ...$ui.get(), ...updates });
  },

  updateExecution: (updates: Partial<ExecutionState>) => {
    $execution.set({ ...$execution.get(), ...updates });
  },
};

export const timerActions = {
  startTimer: () => {
    $timerState.set({ isActive: true, seconds: 0 });
  },

  stopTimer: () => {
    $timerState.set({ isActive: false, seconds: 0 });
  },

  incrementTimer: () => {
    const current = $timerState.get();
    $timerState.set({ ...current, seconds: current.seconds + 1 });
  },
};

export const gitActions = {
  updateGitStatus: (gitInfo: GitInfo) => {
    $gitStatus.set(gitInfo);
  },

  updateStatusInfo: (statusInfo: Partial<StatusInfo>) => {
    const current = $statusInfo.get();
    $statusInfo.set({ ...current, ...statusInfo });
  },

  initializeStatusInfo: async () => {
    const { getCurrentWorkingDirectory, getShortPath, getGitInfo } =
      await import("../utils/git.js");

    const currentCwd = getCurrentWorkingDirectory();
    const shortCwd = getShortPath(currentCwd);

    try {
      const gitInfo = await getGitInfo(currentCwd);
      $statusInfo.set({
        cwd: currentCwd,
        shortCwd,
        gitInfo,
        isLoading: false,
      });
    } catch {
      $statusInfo.set({
        cwd: currentCwd,
        shortCwd,
        gitInfo: { branch: null, isRepo: false },
        isLoading: false,
      });
    }
  },
};

// Helper to get placeholder text based on state
const getPlaceholderText = (
  isInputBlocked: boolean,
  bashMode: boolean,
  isBashExecuting: boolean
): string => {
  if (isInputBlocked || isBashExecuting) {
    return "Please wait... (command in progress)";
  }
  if (bashMode) {
    return "Enter bash command...";
  }
  return 'Type your message... (use "!" to toggle bash mode)';
};

export const $uiState = computed(
  [$ui, $execution, $isInputBlocked, $timerState],
  (ui, execution, isInputBlocked, timerState) => ({
    ...ui,
    isBashExecuting: execution.isBashExecuting,
    isTyping: execution.isTyping,
    isInputBlocked,
    promptSymbol: ui.bashMode ? "$ " : "> ",
    promptColor: ui.bashMode ? "yellow" : "cyan",
    borderColor: ui.bashMode ? "yellow" : "white",
    placeholderText: getPlaceholderText(
      isInputBlocked,
      ui.bashMode,
      execution.isBashExecuting
    ),
    timerState,
  })
);
