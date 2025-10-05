import { getCodePointLength, sliceCodePoints } from "../text-utils.js";
import type { TextBufferState } from "./text-buffer-core.js";

/**
 * Sets the text content of the buffer
 */
export const setText = (
  state: TextBufferState,
  text: string
): TextBufferState => {
  const lines = text === "" ? [""] : text.split("\n");
  const lastLine = lines.at(-1) || "";
  return {
    ...state,
    lines,
    cursorRow: lines.length - 1,
    cursorCol: getCodePointLength(lastLine),
  };
};

/**
 * Inserts text at the current cursor position
 */
export const insertText = (
  state: TextBufferState,
  text: string
): TextBufferState => {
  const lines = [...state.lines];
  const currentLine = lines[state.cursorRow] || "";
  const beforeCursor = sliceCodePoints(currentLine, 0, state.cursorCol);
  const afterCursor = sliceCodePoints(currentLine, state.cursorCol);

  const textLines = text.split("\n");

  if (textLines.length === 1) {
    lines[state.cursorRow] = beforeCursor + text + afterCursor;
    return {
      ...state,
      lines,
      cursorCol: state.cursorCol + getCodePointLength(text),
    };
  }

  lines[state.cursorRow] = beforeCursor + textLines[0];
  const newLines = textLines.slice(1, -1);
  const lastTextLine = textLines.at(-1) ?? "";
  const lastLine = lastTextLine + afterCursor;

  lines.splice(state.cursorRow + 1, 0, ...newLines, lastLine);

  return {
    ...state,
    lines,
    cursorRow: state.cursorRow + textLines.length - 1,
    cursorCol: getCodePointLength(lastTextLine),
  };
};

/**
 * Deletes the character before the cursor (backspace)
 */
export const backspace = (state: TextBufferState): TextBufferState => {
  if (state.cursorRow === 0 && state.cursorCol === 0) {
    return state;
  }

  const lines = [...state.lines];

  if (state.cursorCol > 0) {
    const currentLine = lines[state.cursorRow] || "";
    lines[state.cursorRow] =
      sliceCodePoints(currentLine, 0, state.cursorCol - 1) +
      sliceCodePoints(currentLine, state.cursorCol);
    return {
      ...state,
      lines,
      cursorCol: state.cursorCol - 1,
    };
  }

  if (state.cursorRow > 0) {
    const currentLine = lines[state.cursorRow] || "";
    const prevLine = lines[state.cursorRow - 1] || "";
    const newCol = getCodePointLength(prevLine);

    lines[state.cursorRow - 1] = prevLine + currentLine;
    lines.splice(state.cursorRow, 1);

    return {
      ...state,
      lines,
      cursorRow: state.cursorRow - 1,
      cursorCol: newCol,
    };
  }

  return state;
};

/**
 * Deletes the character at the cursor position
 */
export const deleteChar = (state: TextBufferState): TextBufferState => {
  if (state.cursorRow < 0 || state.cursorRow >= state.lines.length) {
    return state;
  }

  const lines = [...state.lines];
  const currentLine = lines[state.cursorRow] || "";

  if (state.cursorCol < getCodePointLength(currentLine)) {
    lines[state.cursorRow] =
      sliceCodePoints(currentLine, 0, state.cursorCol) +
      sliceCodePoints(currentLine, state.cursorCol + 1);
    return {
      ...state,
      lines,
    };
  }

  if (state.cursorRow < lines.length - 1) {
    const nextLine = lines[state.cursorRow + 1];
    lines[state.cursorRow] = currentLine + nextLine;
    lines.splice(state.cursorRow + 1, 1);
    return {
      ...state,
      lines,
    };
  }

  return state;
};
