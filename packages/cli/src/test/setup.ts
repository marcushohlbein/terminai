import { afterAll, afterEach, beforeAll, mock } from "bun:test";
import { cleanup } from "@testing-library/react";
import React, { type ReactNode } from "react";

if (typeof globalThis.document === "undefined") {
  const { JSDOM } = require("jsdom");
  const dom = new JSDOM("<!DOCTYPE html><html><body></body></html>", {
    url: "http://localhost",
    pretendToBeVisual: true,
    resources: "usable",
  });

  globalThis.window = dom.window as Window & typeof globalThis;
  globalThis.document = dom.window.document;
  globalThis.navigator = dom.window.navigator;
}

const mockStdout = {
  write: mock(),
  isTTY: true,
  columns: 80,
  rows: 24,
};

const mockStderr = {
  write: mock(),
  isTTY: true,
};

const mockStdin = {
  isTTY: true,
  setRawMode: mock(),
  resume: mock(),
  pause: mock(),
  on: mock(),
  off: mock(),
};

const originalEnv = process.env;

mock.module("node-pty", () => ({
  default: {
    spawn: mock(() => ({
      on: mock(),
      write: mock(),
      kill: mock(),
      resize: mock(),
      pid: 12_345,
    })),
  },
}));

mock.module("ink", () => ({
  Box: ({ children }: { children: ReactNode }) =>
    React.createElement("div", { "data-testid": "box" }, children),
  Text: ({ children }: { children: ReactNode }) =>
    React.createElement("span", { "data-testid": "text" }, children),
  useApp: () => ({ exit: mock() }),
  useInput: mock(
    (
      handler: (input: string, key: Record<string, unknown>) => void,
      options?: { isActive?: boolean }
    ) => {
      if (options?.isActive) {
        (globalThis as Record<string, unknown>).__testInputHandler = handler;
      }
    }
  ),
}));

const createChalkMock = (color: string) => (text: string) =>
  `[${color.toUpperCase()}]${text}[/${color.toUpperCase()}]`;

mock.module("chalk", () => ({
  default: {
    blue: createChalkMock("blue"),
    green: createChalkMock("green"),
    red: createChalkMock("red"),
    yellow: createChalkMock("yellow"),
    cyan: createChalkMock("cyan"),
    magenta: createChalkMock("magenta"),
    white: createChalkMock("white"),
    gray: createChalkMock("gray"),
    bold: createChalkMock("bold"),
    dim: createChalkMock("dim"),
    inverse: createChalkMock("inverse"),
  },
}));

mock.module("node:os", () => ({
  default: {
    homedir: mock(() => "/home/test"),
  },
}));

mock.module("conf", () => ({
  default: class MockConf {
    private data: Record<string, unknown> = {};

    get(key: string, defaultValue: unknown = []) {
      return this.data[key] || defaultValue;
    }

    set(key: string, value: unknown) {
      this.data[key] = value;
    }

    delete(key: string) {
      delete this.data[key];
    }

    clear() {
      this.data = {};
    }

    has(key: string) {
      return key in this.data;
    }

    size() {
      return Object.keys(this.data).length;
    }

    store() {
      return this.data;
    }
  },
}));

mock.module("node:fs", () => ({
  existsSync: mock((path: string) => {
    if (path.includes("/home/test/.config/terminai")) {
      return true;
    }
    return false;
  }),
  mkdirSync: mock((path: string) => {
    if (path.includes("/home/test/.config/terminai")) {
      return;
    }
    return;
  }),
  readFileSync: mock((path: string) => {
    if (path.includes("history.json")) {
      return "[]";
    }
    return "";
  }),
  writeFileSync: mock((_path: string, _data: string) => {
    return;
  }),
  copyFileSync: mock((_src: string, _dest: string) => {
    return;
  }),
  renameSync: mock((_src: string, _dest: string) => {
    return;
  }),
}));

beforeAll(() => {
  Object.defineProperty(process, "stdout", {
    value: mockStdout,
    writable: true,
  });

  Object.defineProperty(process, "stderr", {
    value: mockStderr,
    writable: true,
  });

  Object.defineProperty(process, "stdin", {
    value: mockStdin,
    writable: true,
  });

  process.env = {
    ...originalEnv,
    NODE_ENV: "test",
    TERM: "xterm-256color",
  };

  const originalError = console.error;
  console.error = (...args) => {
    if (
      typeof args[0] === "string" &&
      args[0].includes("An update to") &&
      args[0].includes("was not wrapped in act")
    ) {
      return;
    }
    originalError.apply(console, args);
  };
});

const mockCreateTextBuffer = mock((text, width) => {
  let lines: string[];
  if (text === "") {
    lines = [""];
  } else if (text) {
    lines = text.split("\n");
  } else {
    lines = [""];
  }
  return {
    lines,
    cursorRow: 0,
    cursorCol: 0,
    viewportWidth: width,
  };
});

const mockGetText = mock((buffer) => buffer.lines.join("\n"));

const mockInsertText = mock((buffer, text) => {
  const currentLine = buffer.lines[buffer.cursorRow] || "";
  const beforeCursor = currentLine.slice(0, buffer.cursorCol);
  const afterCursor = currentLine.slice(buffer.cursorCol);
  const newText = beforeCursor + text + afterCursor;

  if (text.includes("\n")) {
    const newLines = newText.split("\n");
    const updatedLines = [...buffer.lines];
    updatedLines.splice(buffer.cursorRow, 1, ...newLines);
    const lastNewLine = newLines.at(-1) || "";
    return {
      ...buffer,
      lines: updatedLines,
      cursorRow: buffer.cursorRow + newLines.length - 1,
      cursorCol: lastNewLine.length - afterCursor.length,
    };
  }

  const updatedLines = [...buffer.lines];
  updatedLines[buffer.cursorRow] = newText;
  return {
    ...buffer,
    lines: updatedLines,
    cursorCol: buffer.cursorCol + text.length,
  };
});

const mockBackspace = mock((buffer) => {
  const currentLine = buffer.lines[buffer.cursorRow] || "";

  if (buffer.cursorCol > 0) {
    const newLine =
      currentLine.slice(0, buffer.cursorCol - 1) +
      currentLine.slice(buffer.cursorCol);
    const updatedLines = [...buffer.lines];
    updatedLines[buffer.cursorRow] = newLine;
    return {
      ...buffer,
      lines: updatedLines,
      cursorCol: buffer.cursorCol - 1,
    };
  }

  if (buffer.cursorRow > 0) {
    const prevLine = buffer.lines[buffer.cursorRow - 1] || "";
    const newLine = prevLine + currentLine;
    const updatedLines = [...buffer.lines];
    updatedLines[buffer.cursorRow - 1] = newLine;
    updatedLines.splice(buffer.cursorRow, 1);
    return {
      ...buffer,
      lines: updatedLines,
      cursorRow: buffer.cursorRow - 1,
      cursorCol: prevLine.length,
    };
  }

  return buffer;
});

const mockSetText = mock((buffer, text) => ({ ...buffer, lines: [text] }));
const mockDeleteChar = mock((buffer) => {
  const currentLine = buffer.lines[buffer.cursorRow] || "";

  if (buffer.cursorCol < currentLine.length) {
    const newLine =
      currentLine.slice(0, buffer.cursorCol) +
      currentLine.slice(buffer.cursorCol + 1);
    const updatedLines = [...buffer.lines];
    updatedLines[buffer.cursorRow] = newLine;
    return {
      ...buffer,
      lines: updatedLines,
    };
  }

  if (buffer.cursorRow < buffer.lines.length - 1) {
    const nextLine = buffer.lines[buffer.cursorRow + 1] || "";
    const newLine = currentLine + nextLine;
    const updatedLines = [...buffer.lines];
    updatedLines[buffer.cursorRow] = newLine;
    updatedLines.splice(buffer.cursorRow + 1, 1);
    return {
      ...buffer,
      lines: updatedLines,
    };
  }

  return buffer;
});

// biome-ignore lint/complexity/noExcessiveCognitiveComplexity: Complex cursor movement logic for comprehensive test mocking
const mockMoveCursor = mock((buffer, direction) => {
  switch (direction) {
    case "left":
      if (buffer.cursorCol > 0) {
        return { ...buffer, cursorCol: buffer.cursorCol - 1 };
      }
      if (buffer.cursorRow > 0) {
        const prevLine = buffer.lines[buffer.cursorRow - 1] || "";
        return {
          ...buffer,
          cursorRow: buffer.cursorRow - 1,
          cursorCol: prevLine.length,
        };
      }
      return buffer;
    case "right": {
      const currentLine = buffer.lines[buffer.cursorRow] || "";
      if (buffer.cursorCol < currentLine.length) {
        return { ...buffer, cursorCol: buffer.cursorCol + 1 };
      }
      if (buffer.cursorRow < buffer.lines.length - 1) {
        return { ...buffer, cursorRow: buffer.cursorRow + 1, cursorCol: 0 };
      }
      return buffer;
    }
    case "home":
      return { ...buffer, cursorCol: 0 };
    case "end": {
      const endLine = buffer.lines[buffer.cursorRow] || "";
      return { ...buffer, cursorCol: endLine.length };
    }
    case "wordLeft": {
      const wordLeftLine = buffer.lines[buffer.cursorRow] || "";
      let wordLeftPos = buffer.cursorCol - 1;
      while (
        wordLeftPos >= 0 &&
        whitespaceRegex.test(wordLeftLine[wordLeftPos])
      ) {
        wordLeftPos--;
      }
      while (
        wordLeftPos >= 0 &&
        !whitespaceRegex.test(wordLeftLine[wordLeftPos])
      ) {
        wordLeftPos--;
      }
      return { ...buffer, cursorCol: Math.max(0, wordLeftPos + 1) };
    }
    case "wordRight": {
      const wordRightLine = buffer.lines[buffer.cursorRow] || "";
      let wordRightPos = buffer.cursorCol;

      if (
        wordRightPos < wordRightLine.length &&
        !whitespaceRegex.test(wordRightLine[wordRightPos])
      ) {
        while (
          wordRightPos < wordRightLine.length &&
          !whitespaceRegex.test(wordRightLine[wordRightPos])
        ) {
          wordRightPos++;
        }
      } else {
        while (
          wordRightPos < wordRightLine.length &&
          whitespaceRegex.test(wordRightLine[wordRightPos])
        ) {
          wordRightPos++;
        }
        while (
          wordRightPos < wordRightLine.length &&
          !whitespaceRegex.test(wordRightLine[wordRightPos])
        ) {
          wordRightPos++;
        }
      }
      return { ...buffer, cursorCol: wordRightPos };
    }
    default:
      return buffer;
  }
});

mock.module("../utils/text-buffer/text-buffer-core.js", () => ({
  createTextBuffer: mockCreateTextBuffer,
  getText: mockGetText,
  DEFAULT_VIEWPORT_WIDTH: 80,
}));

mock.module("../utils/text-buffer/text-buffer-editing.js", () => ({
  insertText: mockInsertText,
  backspace: mockBackspace,
  deleteChar: mockDeleteChar,
  setText: mockSetText,
}));

mock.module("../utils/text-buffer/text-buffer-navigation.js", () => ({
  moveCursor: mockMoveCursor,
}));

afterEach(() => {
  cleanup();

  mockStdout.write.mockClear();
  mockStderr.write.mockClear();
  mockStdin.setRawMode.mockClear();
  mockStdin.resume.mockClear();
  mockStdin.pause.mockClear();
  mockStdin.on.mockClear();
  mockStdin.off.mockClear();

  mockCreateTextBuffer.mockClear();
  mockGetText.mockClear();
  mockInsertText.mockClear();
  mockBackspace.mockClear();
  mockDeleteChar.mockClear();
  mockSetText.mockClear();
  mockMoveCursor.mockClear();
});

afterAll(() => {
  process.env = originalEnv;
});

const whitespaceRegex = /\s/;

export const mockProcess = {
  stdout: mockStdout,
  stderr: mockStderr,
  stdin: mockStdin,
};

export const captureOutput = () => ({
  stdout: mockStdout.write.mock.calls
    .map((call: unknown[]) => call[0] as string)
    .join(""),
  stderr: mockStderr.write.mock.calls
    .map((call: unknown[]) => call[0] as string)
    .join(""),
});
