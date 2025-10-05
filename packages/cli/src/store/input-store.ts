import { map } from "nanostores";
import type {
  PendingPermission,
  PermissionLevel,
} from "../types/permissions.js";

type InputConfig = {
  bashMode: boolean;
  isBashExecuting: boolean;
  isTyping: boolean;
  pendingPermission: PendingPermission | null;
};

type InputHandlers = {
  onSubmit: (value: string) => void;
  onClearScreen?: () => void;
  onBashCommand?: (command: string) => void;
  onBashModeChange?: (isBashMode: boolean) => void;
  onBashModeToggle?: () => void;
  onStopCommand?: () => void;
  onStopMessageResponse?: () => void;
  onPermissionChoice?: (level: PermissionLevel) => void;
  onCancelPermission?: () => void;
};

// Initial states
const INITIAL_CONFIG: InputConfig = {
  bashMode: false,
  isBashExecuting: false,
  isTyping: false,
  pendingPermission: null,
};

const INITIAL_HANDLERS: InputHandlers = {
  onSubmit: () => {
    /* empty handler */
  },
};

// State atoms
export const $inputConfig = map<InputConfig>(INITIAL_CONFIG);
export const $inputHandlers = map<InputHandlers>(INITIAL_HANDLERS);

// Actions
export const inputActions = {
  updateConfig: (updates: Partial<InputConfig>) => {
    $inputConfig.set({ ...$inputConfig.get(), ...updates });
  },

  updateHandlers: (updates: Partial<InputHandlers>) => {
    $inputHandlers.set({ ...$inputHandlers.get(), ...updates });
  },

  reset: () => {
    $inputConfig.set(INITIAL_CONFIG);
    $inputHandlers.set(INITIAL_HANDLERS);
  },
};
