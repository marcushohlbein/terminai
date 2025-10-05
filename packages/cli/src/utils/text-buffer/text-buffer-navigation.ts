import {
  getCodePointLength,
  isPunctuation,
  isWordChar,
  toCodePoints,
  WHITESPACE_REGEX,
} from "../text-utils.js";
import type { TextBufferState } from "./text-buffer-core.js";

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

/**
 * Moves cursor one position to the left
 */
const moveLeft = (state: TextBufferState): TextBufferState => {
  const { lines, cursorRow, cursorCol } = state;
  if (cursorCol > 0) {
    return { ...state, cursorCol: cursorCol - 1 };
  }
  if (cursorRow > 0) {
    const prevLine = lines[cursorRow - 1] || "";
    return {
      ...state,
      cursorRow: cursorRow - 1,
      cursorCol: getCodePointLength(prevLine),
    };
  }
  return state;
};

/**
 * Moves cursor one position to the right
 */
const moveRight = (state: TextBufferState): TextBufferState => {
  const { lines, cursorRow, cursorCol } = state;
  const currentLine = lines[cursorRow] || "";
  const lineLength = getCodePointLength(currentLine);
  if (cursorCol < lineLength) {
    return { ...state, cursorCol: cursorCol + 1 };
  }
  if (cursorRow < lines.length - 1) {
    return { ...state, cursorRow: cursorRow + 1, cursorCol: 0 };
  }
  return state;
};

/**
 * Moves cursor up one line
 */
const moveUp = (state: TextBufferState): TextBufferState => {
  const { lines, cursorRow, cursorCol } = state;
  if (cursorRow > 0) {
    const prevLine = lines[cursorRow - 1] || "";
    return {
      ...state,
      cursorRow: cursorRow - 1,
      cursorCol: clamp(cursorCol, 0, getCodePointLength(prevLine)),
    };
  }
  return state;
};

/**
 * Moves cursor down one line
 */
const moveDown = (state: TextBufferState): TextBufferState => {
  const { lines, cursorRow, cursorCol } = state;
  if (cursorRow < lines.length - 1) {
    const nextLine = lines[cursorRow + 1] || "";
    return {
      ...state,
      cursorRow: cursorRow + 1,
      cursorCol: clamp(cursorCol, 0, getCodePointLength(nextLine)),
    };
  }
  return state;
};

/**
 * Moves cursor to the beginning of the current line
 */
const moveHome = (state: TextBufferState): TextBufferState => ({
  ...state,
  cursorCol: 0,
});

/**
 * Moves cursor to the end of the current line
 */
const moveEnd = (state: TextBufferState): TextBufferState => {
  const { lines, cursorRow } = state;
  const currentLine = lines[cursorRow] || "";
  return { ...state, cursorCol: getCodePointLength(currentLine) };
};

/**
 * Moves cursor to the beginning of the previous word
 */
const moveWordLeft = (state: TextBufferState): TextBufferState => {
  const { lines, cursorRow, cursorCol } = state;
  const currentLine = lines[cursorRow] || "";
  if (cursorCol > 0) {
    const newCol = findWordStart(currentLine, cursorCol, true);
    return { ...state, cursorCol: newCol };
  }
  if (cursorRow > 0) {
    const prevLine = lines[cursorRow - 1] || "";
    return {
      ...state,
      cursorRow: cursorRow - 1,
      cursorCol: getCodePointLength(prevLine),
    };
  }
  return state;
};

/**
 * Moves cursor to the beginning of the next word
 */
const moveWordRight = (state: TextBufferState): TextBufferState => {
  const { lines, cursorRow, cursorCol } = state;
  const currentLine = lines[cursorRow] || "";
  const lineLength = getCodePointLength(currentLine);
  if (cursorCol < lineLength) {
    const newCol = findWordStart(currentLine, cursorCol, false);
    return { ...state, cursorCol: newCol };
  }
  if (cursorRow < lines.length - 1) {
    return { ...state, cursorRow: cursorRow + 1, cursorCol: 0 };
  }
  return state;
};

type Direction =
  | "left"
  | "right"
  | "up"
  | "down"
  | "wordLeft"
  | "wordRight"
  | "home"
  | "end";

/**
 * Moves the cursor in the specified direction
 */
export const moveCursor = (
  state: TextBufferState,
  direction: Direction
): TextBufferState => {
  switch (direction) {
    case "left":
      return moveLeft(state);
    case "right":
      return moveRight(state);
    case "up":
      return moveUp(state);
    case "down":
      return moveDown(state);
    case "home":
      return moveHome(state);
    case "end":
      return moveEnd(state);
    case "wordLeft":
      return moveWordLeft(state);
    case "wordRight":
      return moveWordRight(state);
    default:
      return state;
  }
};

/**
 * Finds the start of a word when moving backward through text
 */
const findWordStartBackward = (chars: string[], startPos: number): number => {
  let pos = startPos;
  while (
    pos >= 0 &&
    pos < chars.length &&
    WHITESPACE_REGEX.test(chars[pos] || "")
  ) {
    pos--;
  }

  if (pos < 0) {
    return 0;
  }

  const currentChar = chars[pos];
  if (!currentChar) {
    return pos + 1;
  }

  if (isPunctuation(currentChar)) {
    while (pos >= 0 && chars[pos] === currentChar) {
      pos--;
    }
    return pos + 1;
  }

  if (isWordChar(currentChar)) {
    while (pos >= 0 && isWordChar(chars[pos] || "")) {
      pos--;
    }
    return pos + 1;
  }

  return pos + 1;
};

/**
 * Finds the start of a word when moving forward through text
 */
const findWordStartForward = (chars: string[], startPos: number): number => {
  let pos = startPos;
  while (pos < chars.length && WHITESPACE_REGEX.test(chars[pos] || "")) {
    pos++;
  }

  if (pos >= chars.length) {
    return chars.length;
  }

  const currentChar = chars[pos];
  if (!currentChar) {
    return pos;
  }

  if (isPunctuation(currentChar)) {
    while (pos < chars.length && chars[pos] === currentChar) {
      pos++;
    }
    return pos;
  }

  if (isWordChar(currentChar)) {
    while (pos < chars.length && isWordChar(chars[pos] || "")) {
      pos++;
    }
    return pos;
  }

  return pos;
};

/**
 * Finds the start of a word in a line at the given column position
 */
const findWordStart = (line: string, col: number, backward = true): number => {
  const chars = toCodePoints(line);
  const startPosition = backward ? col - 1 : col;

  if (backward) {
    return findWordStartBackward(chars, startPosition);
  }

  return findWordStartForward(chars, startPosition);
};
