import type { Key } from "ink";
import type { InputConfig } from "../hooks/use-input.js";
import { $ui, chatActions } from "../store/chat-store.js";
import type { TextBufferState } from "./text-buffer/text-buffer-core.js";
import { createTextBuffer, getText } from "./text-buffer/text-buffer-core.js";
import {
  backspace,
  deleteChar,
  insertText,
} from "./text-buffer/text-buffer-editing.js";
import { moveCursor } from "./text-buffer/text-buffer-navigation.js";
import { sliceCodePoints, WHITESPACE_REGEX } from "./text-utils.js";

const CTRL_C_TIMEOUT_MS = 1000;
const WORD_DELETE_PATTERN = /^(\s*\S+)/;

// Types
type HistoryNavigation = {
  navigateHistoryUp: (force?: boolean) => void;
  navigateHistoryDown: (force?: boolean) => void;
  addToHistory: (text: string) => Promise<void>;
  resetNavigation: () => void;
};

type KeyHandlerContext = {
  config: InputConfig;
  buffer: TextBufferState;
  setBuffer: (
    buffer: TextBufferState | ((prev: TextBufferState) => TextBufferState)
  ) => void;
  ctrlcPressed: () => boolean;
  setCtrlcPressed: (pressed: boolean) => void;
  ctrlcTimeoutRef: React.MutableRefObject<NodeJS.Timeout | null>;
  historyNavigation: HistoryNavigation;
};

const updateBufferLine = (
  buffer: TextBufferState,
  newLine: string,
  newCursorCol?: number
): TextBufferState => ({
  ...buffer,
  lines: buffer.lines.map((line, idx) =>
    idx === buffer.cursorRow ? newLine : line
  ),
  ...(newCursorCol !== undefined && { cursorCol: newCursorCol }),
});

const handleCtrlC = (context: KeyHandlerContext): void => {
  const { config, ctrlcPressed, setCtrlcPressed, ctrlcTimeoutRef } = context;

  const uiState = $ui.get();
  if (uiState.outputExpanded) {
    chatActions.toggleOutputExpanded();
    return;
  }

  if (config.isBashExecuting && config.onStopCommand) {
    config.onStopCommand();
    return;
  }

  if (config.isTyping && config.onStopMessageResponse) {
    config.onStopMessageResponse();
    return;
  }

  if (ctrlcPressed()) {
    process.exit(0);
  } else {
    setCtrlcPressed(true);
    if (ctrlcTimeoutRef.current) {
      clearTimeout(ctrlcTimeoutRef.current);
    }
    ctrlcTimeoutRef.current = setTimeout(() => {
      setCtrlcPressed(false);
    }, CTRL_C_TIMEOUT_MS);
  }
};

const handleCtrlB = () => false;

const handleWordDelete = (context: KeyHandlerContext): void => {
  const { buffer, setBuffer, historyNavigation } = context;
  const currentLine = buffer.lines[buffer.cursorRow] || "";
  const beforeCursor = currentLine.slice(0, buffer.cursorCol);
  const afterCursor = currentLine.slice(buffer.cursorCol);

  if (beforeCursor.length === 0) {
    const trimmedLine = currentLine.trim();
    if (trimmedLine === "") {
      return;
    }

    const words = trimmedLine.split(WHITESPACE_REGEX);
    if (words.length > 1) {
      const newLine = `${words.slice(0, -1).join(" ")} `;
      setBuffer(updateBufferLine(buffer, newLine, 0));
    } else {
      setBuffer(updateBufferLine(buffer, "", 0));
    }
    historyNavigation.resetNavigation();
    return;
  }

  let pos = beforeCursor.length - 1;

  while (pos >= 0 && WHITESPACE_REGEX.test(beforeCursor.charAt(pos))) {
    pos--;
  }

  while (pos >= 0 && !WHITESPACE_REGEX.test(beforeCursor.charAt(pos))) {
    pos--;
  }

  const newBeforeCursor = beforeCursor.slice(0, pos + 1);
  const newLine = newBeforeCursor + afterCursor;
  const newCursorCol = newBeforeCursor.length;

  setBuffer(updateBufferLine(buffer, newLine, newCursorCol));
  historyNavigation.resetNavigation();
};

const handleWordDeleteForward = (context: KeyHandlerContext): void => {
  const { buffer, setBuffer, historyNavigation } = context;
  const currentLine = buffer.lines[buffer.cursorRow] || "";
  const afterCursor = currentLine.slice(buffer.cursorCol);

  if (afterCursor.length === 0) {
    if (buffer.cursorRow < buffer.lines.length - 1) {
      const nextLine = buffer.lines[buffer.cursorRow + 1] || "";
      const match = nextLine.match(WORD_DELETE_PATTERN);
      if (match?.[1]) {
        const wordToDelete = match[1];
        const newNextLine = nextLine.slice(wordToDelete.length);
        const newBuffer = {
          ...buffer,
          lines: buffer.lines.map((line, idx) => {
            if (idx === buffer.cursorRow) {
              return currentLine;
            }
            if (idx === buffer.cursorRow + 1) {
              return newNextLine;
            }
            return line;
          }),
        };
        setBuffer(newBuffer);
        historyNavigation.resetNavigation();
      }
    }
    return;
  }

  let pos = 0;
  while (
    pos < afterCursor.length &&
    WHITESPACE_REGEX.test(afterCursor.charAt(pos))
  ) {
    pos++;
  }
  while (
    pos < afterCursor.length &&
    !WHITESPACE_REGEX.test(afterCursor.charAt(pos))
  ) {
    pos++;
  }

  const newAfterCursor = afterCursor.slice(pos);
  const newLine = currentLine.slice(0, buffer.cursorCol) + newAfterCursor;

  setBuffer(updateBufferLine(buffer, newLine));
  historyNavigation.resetNavigation();
};

const handleKillLine = (context: KeyHandlerContext): void => {
  const { buffer, setBuffer, historyNavigation } = context;
  const currentLine = buffer.lines[buffer.cursorRow] || "";
  const beforeCursor = sliceCodePoints(currentLine, 0, buffer.cursorCol);
  setBuffer(updateBufferLine(buffer, beforeCursor));
  historyNavigation.resetNavigation();
};

const handleKillLineLeft = (context: KeyHandlerContext): void => {
  const { buffer, setBuffer, historyNavigation } = context;
  const currentLine = buffer.lines[buffer.cursorRow] || "";
  const afterCursor = sliceCodePoints(currentLine, buffer.cursorCol);
  setBuffer(updateBufferLine(buffer, afterCursor, 0));
  historyNavigation.resetNavigation();
};

const handleBashModeToggle = (
  bufferText: string,
  config: InputConfig
): boolean => {
  if (bufferText === "" && !config.bashMode && config.onBashModeChange) {
    config.onBashModeChange(true);
    return true;
  }

  if (bufferText !== "" && !config.bashMode && config.onBashModeChange) {
    config.onBashModeChange(true);
    return true;
  }

  if (config.bashMode && config.onBashModeToggle) {
    config.onBashModeToggle();
    return true;
  }

  return false;
};

const handleSubmit = async (context: KeyHandlerContext): Promise<void> => {
  const { config, buffer, setBuffer, historyNavigation } = context;

  if (config.isBashExecuting) {
    return;
  }

  const text = getText(buffer).trim();
  if (text) {
    await historyNavigation.addToHistory(text);

    if (config.bashMode && config.onBashCommand) {
      config.onBashCommand(text);
    } else {
      config.onSubmit(text);
    }
    setBuffer(createTextBuffer("", buffer.viewportWidth));
  }
};

const handleEscape = (context: KeyHandlerContext): void => {
  const { config, buffer, setBuffer } = context;

  const uiState = $ui.get();
  if (uiState.outputExpanded) {
    chatActions.toggleOutputExpanded();
    return;
  }

  if (config.isBashExecuting && config.onStopCommand) {
    config.onStopCommand();
    return;
  }

  if (config.isTyping && config.onStopMessageResponse) {
    config.onStopMessageResponse();
    return;
  }

  if (config.bashMode && config.onBashModeChange) {
    config.onBashModeChange(false);
    setBuffer(createTextBuffer("", buffer.viewportWidth));
  }

  if (config.onEscape) {
    config.onEscape();
  }
};

const handleRegularArrowKeys = (
  key: Key,
  context: KeyHandlerContext
): boolean => {
  if (key.upArrow) {
    context.historyNavigation.navigateHistoryUp();
    return true;
  }
  if (key.downArrow) {
    context.historyNavigation.navigateHistoryDown();
    return true;
  }
  if (key.leftArrow) {
    context.setBuffer((prevBuffer) => moveCursor(prevBuffer, "left"));
    return true;
  }
  if (key.rightArrow) {
    context.setBuffer((prevBuffer) => moveCursor(prevBuffer, "right"));
    return true;
  }
  return false;
};

const handleArrowKeys = (key: Key, context: KeyHandlerContext): boolean =>
  handleRegularArrowKeys(key, context);

const handleControlKeys = (
  input: string,
  key: Key,
  context: KeyHandlerContext
): boolean => {
  if (!key.ctrl) {
    return false;
  }

  if (key.leftArrow) {
    context.setBuffer((prevBuffer) => moveCursor(prevBuffer, "wordLeft"));
    return true;
  }
  if (key.rightArrow) {
    context.setBuffer((prevBuffer) => moveCursor(prevBuffer, "wordRight"));
    return true;
  }

  switch (input) {
    case "w":
      handleWordDelete(context);
      return true;
    case "k":
      handleKillLine(context);
      return true;
    case "u":
      handleKillLineLeft(context);
      return true;
    case "a":
      context.setBuffer((prevBuffer) => moveCursor(prevBuffer, "home"));
      return true;
    case "e":
      context.setBuffer((prevBuffer) => moveCursor(prevBuffer, "end"));
      return true;
    case "b":
      context.setBuffer((prevBuffer) => moveCursor(prevBuffer, "left"));
      return true;
    case "f":
      context.setBuffer((prevBuffer) => moveCursor(prevBuffer, "right"));
      return true;
    case "h":
      context.setBuffer((prevBuffer) => backspace(prevBuffer));
      return true;
    case "d":
      context.setBuffer((prevBuffer) => deleteChar(prevBuffer));
      return true;
    case "l":
      context.config.onClearScreen?.();
      return true;
    case "p":
      context.historyNavigation.navigateHistoryUp();
      return true;
    case "n":
      context.historyNavigation.navigateHistoryDown();
      return true;
    case "o": {
      chatActions.toggleOutputExpanded();
      return true;
    }
    default:
      return false;
  }
};

const handleMetaKeys = (
  input: string,
  key: Key,
  context: KeyHandlerContext
): boolean => {
  if (!key.meta) {
    return false;
  }

  if (key.leftArrow || input === "b") {
    context.setBuffer((prevBuffer) => moveCursor(prevBuffer, "wordLeft"));
    return true;
  }
  if (key.rightArrow || input === "f") {
    context.setBuffer((prevBuffer) => moveCursor(prevBuffer, "wordRight"));
    return true;
  }
  if (key.backspace || key.delete) {
    context.setBuffer(createTextBuffer("", context.buffer.viewportWidth));
    context.historyNavigation.resetNavigation();
    return true;
  }
  return false;
};

const handleDeletionKeys = (
  input: string,
  key: Key,
  context: KeyHandlerContext
): boolean => {
  if (key.ctrl && key.backspace) {
    handleWordDelete(context);
    return true;
  }

  if (key.ctrl && key.delete) {
    handleWordDeleteForward(context);
    return true;
  }

  if (
    key.backspace ||
    input === "\x08" ||
    input === "\x7F" ||
    (key.delete && !key.ctrl && !key.meta && !key.shift)
  ) {
    const currentText = getText(context.buffer).trim();
    if (
      context.config.bashMode &&
      currentText === "" &&
      context.config.onBashModeChange
    ) {
      context.config.onBashModeChange(false);
      context.setBuffer(createTextBuffer("", context.buffer.viewportWidth));
    } else {
      context.setBuffer((prevBuffer) => backspace(prevBuffer));
      context.historyNavigation.resetNavigation();
    }
    return true;
  }

  if (input === "\x1B[3~" || input === "\x04" || input === "\x1B[P") {
    context.setBuffer((prevBuffer) => deleteChar(prevBuffer));
    context.historyNavigation.resetNavigation();
    return true;
  }

  return false;
};

const handleSpecialSequences = (
  input: string,
  context: KeyHandlerContext
): boolean => {
  if (input === "\x01") {
    context.setBuffer((prevBuffer) => moveCursor(prevBuffer, "home"));
    return true;
  }
  if (input === "\x05") {
    context.setBuffer((prevBuffer) => moveCursor(prevBuffer, "end"));
    return true;
  }
  return false;
};

const handleSpecialKeys = (
  input: string,
  key: Key,
  context: KeyHandlerContext
): boolean => {
  if (key.escape) {
    handleEscape(context);
    return true;
  }
  if (key.return || input === "\r") {
    if (context.config.isBashExecuting) {
      return true;
    }
    handleSubmit(context);
    return true;
  }
  if (key.tab) {
    if (key.shift) {
      chatActions.toggleAutoRun();
      return true;
    }

    return true;
  }
  return false;
};

const handleTextInput = (
  input: string,
  context: KeyHandlerContext
): boolean => {
  if (!input || input.length === 0) {
    return false;
  }

  if (input === "!") {
    const bufferText = getText(context.buffer).trim();
    const handled = handleBashModeToggle(bufferText, context.config);

    if (!handled) {
      context.setBuffer((prevBuffer) => insertText(prevBuffer, input));
      context.historyNavigation.resetNavigation();
    }
    return true;
  }

  if (input === "\n") {
    context.setBuffer((prevBuffer) => insertText(prevBuffer, input));
    context.historyNavigation.resetNavigation();
    return true;
  }

  context.setBuffer((prevBuffer) => insertText(prevBuffer, input));
  context.historyNavigation.resetNavigation();
  return true;
};

const handleSpecialKeyCombinations = (
  input: string,
  key: Key,
  context: KeyHandlerContext
): boolean => {
  if (key.ctrl && input === "c") {
    handleCtrlC(context);
    return true;
  }

  if (key.ctrl && input === "b" && handleCtrlB()) {
    return true;
  }

  return false;
};

export const processKeyInput = (
  input: string,
  key: Key,
  context: KeyHandlerContext
): void => {
  const { config } = context;

  // Always handle critical keys (Ctrl+C, Escape) even when not focused or disabled
  if (key.ctrl && input === "c") {
    handleCtrlC(context);
    return;
  }

  if (key.escape) {
    handleEscape(context);
    return;
  }

  if (!config.focus || config.disabled) {
    return;
  }

  if (handleSpecialKeyCombinations(input, key, context)) {
    return;
  }

  if (handleControlKeys(input, key, context)) {
    return;
  }
  if (handleMetaKeys(input, key, context)) {
    return;
  }
  if (handleDeletionKeys(input, key, context)) {
    return;
  }
  if (handleArrowKeys(key, context)) {
    return;
  }
  if (handleSpecialSequences(input, context)) {
    return;
  }
  if (handleSpecialKeys(input, key, context)) {
    return;
  }

  handleTextInput(input, context);
};
