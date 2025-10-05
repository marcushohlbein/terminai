import type { Key } from "ink";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { $ui, chatActions } from "../store/chat-store.js";
import { processKeyInput as processKeyInputHandler } from "../utils/key-handlers.js";
import {
  createTextBuffer,
  DEFAULT_VIEWPORT_WIDTH,
  type TextBufferState,
} from "../utils/text-buffer/text-buffer-core.js";
import { sliceCodePoints } from "../utils/text-utils.js";
import { useHistory } from "./use-history.js";

export type InputConfig = {
  focus: boolean;
  disabled: boolean;
  bashMode: boolean;
  isTyping?: boolean;
  isBashExecuting?: boolean;
  onSubmit: (value: string) => void;
  onEscape?: () => void;
  onBashModeToggle?: () => void;
  onClearScreen?: () => void;
  onBashCommand?: (command: string) => void;
  onBashModeChange?: (isBashMode: boolean) => void;
  onStopCommand?: () => void;
  onStopMessageResponse?: () => void;
};

type InputState = {
  buffer: TextBufferState;
  ctrlcPressed: boolean;
  currentLine: string;
  beforeCursor: string;
  afterCursor: string;
  cursorChar: string;
  displayText: string;
  isEmpty: boolean;
  processKeyInput: (input: string, key: Key) => void;
  clear: () => void;
  setValue: (value: string) => void;
  navigateHistoryUp: (force?: boolean) => void;
  navigateHistoryDown: (force?: boolean) => void;
  addToHistory: (text: string) => Promise<void>;
  resetHistoryNavigation: () => void;
};

export const useInput = (config: InputConfig): InputState => {
  const [buffer, setBuffer] = useState<TextBufferState>(() =>
    createTextBuffer("", DEFAULT_VIEWPORT_WIDTH)
  );

  const ctrlcTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(
    () => () => {
      if (ctrlcTimeoutRef.current) {
        clearTimeout(ctrlcTimeoutRef.current);
      }
    },
    []
  );

  const historyNavigation = useHistory({
    bashMode: config.bashMode,
    buffer,
    setBuffer,
    onEndOfHistory: undefined,
  });

  const displayCalculations = useMemo(() => {
    const currentLine = buffer.lines[buffer.cursorRow] || "";
    const beforeCursor = sliceCodePoints(currentLine, 0, buffer.cursorCol);
    const afterCursor = sliceCodePoints(currentLine, buffer.cursorCol);
    const cursorChar = (afterCursor.length > 0 && afterCursor[0]) || " ";
    const displayText = buffer.lines.join("\n");
    const isEmpty = displayText.length === 0;

    return {
      currentLine,
      beforeCursor,
      afterCursor,
      cursorChar,
      displayText,
      isEmpty,
    };
  }, [buffer.lines, buffer.cursorRow, buffer.cursorCol]);

  const keyHandlerContext = useMemo(
    () => ({
      config,
      buffer,
      setBuffer,
      ctrlcPressed: () => $ui.get().ctrlcPressed,
      setCtrlcPressed: chatActions.setCtrlcPressed,
      ctrlcTimeoutRef,
      historyNavigation,
    }),
    [config, buffer, historyNavigation]
  );

  const processKeyInput = useCallback(
    (input: string, key: Key): void => {
      processKeyInputHandler(input, key, keyHandlerContext);
    },
    [keyHandlerContext]
  );

  const clear = useCallback(() => {
    setBuffer(createTextBuffer("", buffer.viewportWidth));
  }, [buffer.viewportWidth]);

  const setValue = useCallback(
    (value: string) => {
      setBuffer(createTextBuffer(value, buffer.viewportWidth));
    },
    [buffer.viewportWidth]
  );

  return {
    buffer,
    ctrlcPressed: $ui.get().ctrlcPressed,
    processKeyInput,
    clear,
    setValue,
    ...displayCalculations,
    navigateHistoryUp: historyNavigation.navigateHistoryUp,
    navigateHistoryDown: historyNavigation.navigateHistoryDown,
    addToHistory: historyNavigation.addToHistory,
    resetHistoryNavigation: historyNavigation.resetNavigation,
  };
};
