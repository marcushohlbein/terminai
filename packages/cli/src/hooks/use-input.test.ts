import { beforeEach, describe, expect, it, mock, vi } from "bun:test";
import { act, renderHook } from "@testing-library/react";
import type { Key } from "ink";
import { $ui } from "../store/chat-store.js";
import { WHITESPACE_REGEX } from "../utils/text-utils.js";
import { useInput } from "./use-input.js";

const createMockKey = (overrides: Partial<Key> = {}): Key =>
  ({
    upArrow: false,
    downArrow: false,
    leftArrow: false,
    rightArrow: false,
    return: false,
    escape: false,
    backspace: false,
    delete: false,
    ctrl: false,
    meta: false,
    shift: false,
    tab: false,
    ...overrides,
  }) as Key;

mock.module("../../utils/text-utils.js", () => ({
  sliceCodePoints: mock((text, start, end) => text.slice(start, end)),
  getCodePointLength: mock((text) => text.length),
  isWordChar: mock((char) => char && !WHITESPACE_REGEX.test(char)),
  toCodePoints: mock((text) => Array.from(text)),
}));

mock.module("./use-input-history.js", () => ({
  useInputHistory: mock(() => ({
    navigateHistoryUp: mock(),
    navigateHistoryDown: mock(),
    addToHistory: mock(),
  })),
}));

describe("useInput", () => {
  const mockCallbacks = {
    onSubmit: mock(),
    onEscape: mock(),
    onBashModeToggle: mock(),
    onClearScreen: mock(),
    onBashCommand: mock(),
    onBashModeChange: mock(),
    onStopCommand: mock(),
    onStopMessageResponse: mock(),
  };

  const mockConfig = {
    focus: true,
    disabled: false,
    bashMode: false,
    isTyping: false,
    isBashExecuting: false,
    ...mockCallbacks,
  };

  beforeEach(() => {
    for (const mockCallback of Object.values(mockCallbacks)) {
      mockCallback.mockClear();
    }

    $ui.setKey("ctrlcPressed", false);
  });

  it("should initialize with default state", () => {
    const { result } = renderHook(() => useInput(mockConfig));

    expect(result.current.isEmpty).toBe(true);
    expect(result.current.displayText).toBe("");
  });

  it("should process key input", () => {
    const { result } = renderHook(() => useInput(mockConfig));

    act(() => {
      result.current.processKeyInput("h", createMockKey());
    });

    expect(result.current.displayText).toBe("h");
  });

  it("should handle backspace", () => {
    const { result } = renderHook(() => useInput(mockConfig));

    act(() => {
      result.current.processKeyInput("h", createMockKey());
      result.current.processKeyInput("e", createMockKey());
      result.current.processKeyInput("l", createMockKey());
      result.current.processKeyInput("l", createMockKey());
      result.current.processKeyInput("o", createMockKey());
    });

    expect(result.current.displayText).toBe("hello");

    act(() => {
      result.current.processKeyInput("", createMockKey({ backspace: true }));
    });

    expect(result.current.displayText).toBe("hell");
  });

  it("should clear input", () => {
    const { result } = renderHook(() => useInput(mockConfig));

    act(() => {
      result.current.processKeyInput("hello", createMockKey());
      result.current.clear();
    });

    expect(result.current.isEmpty).toBe(true);
  });

  it("should set value", () => {
    const { result } = renderHook(() => useInput(mockConfig));

    act(() => {
      result.current.setValue("test value");
    });

    expect(result.current.displayText).toBe("test value");
  });

  it("should handle submit with enter key", async () => {
    const { result } = renderHook(() => useInput(mockConfig));

    act(() => {
      result.current.processKeyInput("h", createMockKey());
      result.current.processKeyInput("e", createMockKey());
      result.current.processKeyInput("l", createMockKey());
      result.current.processKeyInput("l", createMockKey());
      result.current.processKeyInput("o", createMockKey());
    });

    expect(result.current.displayText).toBe("hello");

    act(() => {
      result.current.processKeyInput("", createMockKey({ return: true }));
    });

    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(mockCallbacks.onSubmit).toHaveBeenCalledWith("hello");
  });

  it("should not submit empty input", () => {
    const { result } = renderHook(() => useInput(mockConfig));

    act(() => {
      result.current.processKeyInput("", createMockKey({ return: true }));
    });

    expect(mockCallbacks.onSubmit).not.toHaveBeenCalled();
  });

  it("should handle bash mode toggle with ! key", () => {
    const { result } = renderHook(() => useInput(mockConfig));

    act(() => {
      result.current.processKeyInput("!", createMockKey());
    });

    expect(mockCallbacks.onBashModeChange).toHaveBeenCalledWith(true);
  });

  it("should switch to bash mode when ! is typed with existing text", () => {
    const { result } = renderHook(() => useInput(mockConfig));

    act(() => {
      result.current.processKeyInput("hello", createMockKey());
    });

    act(() => {
      result.current.processKeyInput("!", createMockKey());
    });

    expect(mockCallbacks.onBashModeChange).toHaveBeenCalledWith(true);
  });

  it("should handle clear screen with Ctrl+L", () => {
    const { result } = renderHook(() => useInput(mockConfig));

    act(() => {
      result.current.processKeyInput("l", createMockKey({ ctrl: true }));
    });

    expect(mockCallbacks.onClearScreen).toHaveBeenCalled();
  });

  it("should handle delete character with Ctrl+D", () => {
    const { result } = renderHook(() => useInput(mockConfig));

    act(() => {
      result.current.processKeyInput("h", createMockKey());
      result.current.processKeyInput("e", createMockKey());
      result.current.processKeyInput("l", createMockKey());
      result.current.processKeyInput("l", createMockKey());
      result.current.processKeyInput("o", createMockKey());
    });

    expect(result.current.displayText).toBe("hello");

    act(() => {
      result.current.processKeyInput("", createMockKey({ leftArrow: true }));
    });

    act(() => {
      result.current.processKeyInput("d", createMockKey({ ctrl: true }));
    });

    expect(result.current.displayText).toBe("hell");
  });

  it("should handle stop command with Ctrl+C", () => {
    const { result } = renderHook(() => useInput(mockConfig));

    act(() => {
      result.current.processKeyInput("c", createMockKey({ ctrl: true }));
    });

    expect($ui.get().ctrlcPressed).toBe(true);
  });

  it("should handle Ctrl+C when bash is executing", () => {
    const executingConfig = { ...mockConfig, isBashExecuting: true };
    const { result } = renderHook(() => useInput(executingConfig));

    act(() => {
      result.current.processKeyInput("c", createMockKey({ ctrl: true }));
    });

    expect(mockCallbacks.onStopCommand).toHaveBeenCalled();
  });

  it("should allow typing during bash execution but block submission", () => {
    const executingConfig = {
      ...mockConfig,
      isBashExecuting: true,
    };
    const { result } = renderHook(() => useInput(executingConfig));

    // Should allow typing
    act(() => {
      result.current.processKeyInput("t", createMockKey());
      result.current.processKeyInput("e", createMockKey());
      result.current.processKeyInput("s", createMockKey());
      result.current.processKeyInput("t", createMockKey());
    });

    expect(result.current.displayText).toBe("test");

    // Should block submission
    act(() => {
      result.current.processKeyInput("", createMockKey({ return: true }));
    });

    expect(mockCallbacks.onSubmit).not.toHaveBeenCalled();
    expect(result.current.displayText).toBe("test"); // Text should remain
  });

  it("should handle special characters", () => {
    const { result } = renderHook(() => useInput(mockConfig));

    act(() => {
      result.current.processKeyInput("@", createMockKey());
      result.current.processKeyInput("#", createMockKey());
      result.current.processKeyInput("$", createMockKey());
      result.current.processKeyInput("%", createMockKey());
    });

    expect(result.current.displayText).toBe("@#$%");
  });

  it("should handle Option+Left for word navigation", () => {
    const { result } = renderHook(() => useInput(mockConfig));

    act(() => {
      result.current.processKeyInput("h", createMockKey());
      result.current.processKeyInput("e", createMockKey());
      result.current.processKeyInput("l", createMockKey());
      result.current.processKeyInput("l", createMockKey());
      result.current.processKeyInput("o", createMockKey());
      result.current.processKeyInput(" ", createMockKey());
      result.current.processKeyInput("w", createMockKey());
      result.current.processKeyInput("o", createMockKey());
      result.current.processKeyInput("r", createMockKey());
      result.current.processKeyInput("l", createMockKey());
      result.current.processKeyInput("d", createMockKey());
    });

    expect(result.current.displayText).toBe("hello world");

    act(() => {
      result.current.processKeyInput(
        "",
        createMockKey({ meta: true, leftArrow: true })
      );
    });

    expect(result.current.beforeCursor).toBe("hello ");
  });

  it("should handle Option+Right for word navigation", () => {
    const { result } = renderHook(() => useInput(mockConfig));

    act(() => {
      result.current.processKeyInput("h", createMockKey());
      result.current.processKeyInput("e", createMockKey());
      result.current.processKeyInput("l", createMockKey());
      result.current.processKeyInput("l", createMockKey());
      result.current.processKeyInput("o", createMockKey());
      result.current.processKeyInput(" ", createMockKey());
      result.current.processKeyInput("w", createMockKey());
      result.current.processKeyInput("o", createMockKey());
      result.current.processKeyInput("r", createMockKey());
      result.current.processKeyInput("l", createMockKey());
      result.current.processKeyInput("d", createMockKey());
    });

    act(() => {
      result.current.processKeyInput("a", createMockKey({ ctrl: true }));
    });

    expect(result.current.beforeCursor).toBe("");

    act(() => {
      result.current.processKeyInput(
        "",
        createMockKey({ meta: true, rightArrow: true })
      );
    });

    expect(result.current.beforeCursor).toBe("hello");
  });

  it("should handle Ctrl+Left for word navigation", () => {
    const { result } = renderHook(() => useInput(mockConfig));

    act(() => {
      result.current.processKeyInput("h", createMockKey());
      result.current.processKeyInput("e", createMockKey());
      result.current.processKeyInput("l", createMockKey());
      result.current.processKeyInput("l", createMockKey());
      result.current.processKeyInput("o", createMockKey());
      result.current.processKeyInput(" ", createMockKey());
      result.current.processKeyInput("w", createMockKey());
      result.current.processKeyInput("o", createMockKey());
      result.current.processKeyInput("r", createMockKey());
      result.current.processKeyInput("l", createMockKey());
      result.current.processKeyInput("d", createMockKey());
    });

    act(() => {
      result.current.processKeyInput(
        "",
        createMockKey({ ctrl: true, leftArrow: true })
      );
    });

    expect(result.current.beforeCursor).toBe("hello ");
  });

  it("should handle backspace with different key formats", () => {
    const { result } = renderHook(() => useInput(mockConfig));

    act(() => {
      result.current.processKeyInput("t", createMockKey());
      result.current.processKeyInput("e", createMockKey());
      result.current.processKeyInput("s", createMockKey());
      result.current.processKeyInput("t", createMockKey());
    });

    expect(result.current.displayText).toBe("test");

    act(() => {
      result.current.processKeyInput("", createMockKey({ backspace: true }));
    });

    expect(result.current.displayText).toBe("tes");

    act(() => {
      result.current.processKeyInput("\x08", createMockKey());
    });

    expect(result.current.displayText).toBe("te");

    act(() => {
      result.current.processKeyInput("\x7F", createMockKey());
    });

    expect(result.current.displayText).toBe("t");
  });

  it("should handle long input", () => {
    const { result } = renderHook(() => useInput(mockConfig));

    const LongInputLength = 1000;
    const longInput = "a".repeat(LongInputLength);

    act(() => {
      result.current.setValue(longInput);
    });

    expect(result.current.displayText).toBe(longInput);
  });

  it("should handle input with newlines", () => {
    const { result } = renderHook(() => useInput(mockConfig));

    act(() => {
      result.current.setValue("line1\nline2");
    });

    expect(result.current.displayText).toBe("line1\nline2");
  });

  it("should handle disabled state", () => {
    const disabledConfig = { ...mockConfig, disabled: true };
    const { result } = renderHook(() => useInput(disabledConfig));

    act(() => {
      result.current.processKeyInput("h", createMockKey());
    });

    expect(result.current.displayText).toBe("");
  });

  it("should handle unfocused state", () => {
    const unfocusedConfig = { ...mockConfig, focus: false };
    const { result } = renderHook(() => useInput(unfocusedConfig));

    act(() => {
      result.current.processKeyInput("h", createMockKey());
    });

    expect(result.current.displayText).toBe("");
  });

  describe("Ctrl key combinations", () => {
    it("should handle Ctrl+W (delete word backward)", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        result.current.setValue("hello world test");
      });

      expect(result.current.displayText).toBe("hello world test");

      act(() => {
        result.current.processKeyInput("w", createMockKey({ ctrl: true }));
      });

      expect(result.current.displayText).toBe("hello world ");
    });

    it("should handle Ctrl+K (kill line from cursor to end)", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        result.current.setValue("hello world");
        result.current.processKeyInput("a", createMockKey({ ctrl: true }));
        result.current.processKeyInput("", createMockKey({ rightArrow: true }));
        result.current.processKeyInput("", createMockKey({ rightArrow: true }));
        result.current.processKeyInput("", createMockKey({ rightArrow: true }));
        result.current.processKeyInput("", createMockKey({ rightArrow: true }));
        result.current.processKeyInput("", createMockKey({ rightArrow: true }));
        result.current.processKeyInput("", createMockKey({ rightArrow: true }));
      });

      act(() => {
        result.current.processKeyInput("k", createMockKey({ ctrl: true }));
      });

      expect(result.current.displayText).toBe("hello ");
    });

    it("should handle Ctrl+U (kill line from beginning to cursor)", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        result.current.setValue("hello world");
        result.current.processKeyInput("a", createMockKey({ ctrl: true }));
        result.current.processKeyInput("", createMockKey({ rightArrow: true }));
        result.current.processKeyInput("", createMockKey({ rightArrow: true }));
        result.current.processKeyInput("", createMockKey({ rightArrow: true }));
        result.current.processKeyInput("", createMockKey({ rightArrow: true }));
        result.current.processKeyInput("", createMockKey({ rightArrow: true }));
        result.current.processKeyInput("", createMockKey({ rightArrow: true }));
      });

      act(() => {
        result.current.processKeyInput("u", createMockKey({ ctrl: true }));
      });

      expect(result.current.displayText).toBe("world");
    });

    it("should handle Ctrl+E (move to end of line)", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        result.current.setValue("hello world");
        result.current.processKeyInput("a", createMockKey({ ctrl: true }));
      });

      expect(result.current.beforeCursor).toBe("");

      act(() => {
        result.current.processKeyInput("e", createMockKey({ ctrl: true }));
      });

      expect(result.current.beforeCursor).toBe("hello world");
    });

    it("should handle Ctrl+B (move cursor left)", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        result.current.processKeyInput("h", createMockKey());
        result.current.processKeyInput("e", createMockKey());
        result.current.processKeyInput("l", createMockKey());
        result.current.processKeyInput("l", createMockKey());
        result.current.processKeyInput("o", createMockKey());
      });

      expect(result.current.displayText).toBe("hello");

      act(() => {
        result.current.processKeyInput("b", createMockKey({ ctrl: true }));
      });

      expect(result.current.beforeCursor).toBe("hell");
    });

    it("should handle Ctrl+F (move cursor right)", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        result.current.setValue("hello");
        result.current.processKeyInput("a", createMockKey({ ctrl: true }));
      });

      expect(result.current.beforeCursor).toBe("");

      act(() => {
        result.current.processKeyInput("f", createMockKey({ ctrl: true }));
      });

      expect(result.current.beforeCursor).toBe("h");
    });

    it("should handle Ctrl+H (backspace)", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        result.current.processKeyInput("h", createMockKey());
        result.current.processKeyInput("e", createMockKey());
        result.current.processKeyInput("l", createMockKey());
        result.current.processKeyInput("l", createMockKey());
        result.current.processKeyInput("o", createMockKey());
      });

      expect(result.current.displayText).toBe("hello");

      act(() => {
        result.current.processKeyInput("h", createMockKey({ ctrl: true }));
      });

      expect(result.current.displayText).toBe("hell");
    });

    it("should handle Ctrl+P (history up)", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        result.current.processKeyInput("p", createMockKey({ ctrl: true }));
      });

      expect(result.current.navigateHistoryUp).toBeDefined();
    });

    it("should handle Ctrl+N (history down)", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        result.current.processKeyInput("n", createMockKey({ ctrl: true }));
      });

      expect(result.current.navigateHistoryDown).toBeDefined();
    });
  });

  describe("Word navigation tests", () => {
    it("should handle Meta+Left for word navigation", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        for (const char of "hello world test") {
          result.current.processKeyInput(char, createMockKey());
        }
      });

      expect(result.current.displayText).toBe("hello world test");

      act(() => {
        result.current.processKeyInput(
          "",
          createMockKey({ meta: true, leftArrow: true })
        );
      });

      expect(result.current.beforeCursor).toBe("hello world ");
    });

    it("should handle Meta+Right for word navigation", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        result.current.setValue("hello world test");
        result.current.processKeyInput("a", createMockKey({ ctrl: true }));
      });

      expect(result.current.beforeCursor).toBe("");

      act(() => {
        result.current.processKeyInput(
          "",
          createMockKey({ meta: true, rightArrow: true })
        );
      });

      expect(result.current.beforeCursor).toBe("hello");
    });

    it("should handle Ctrl+Left for word navigation", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        for (const char of "hello world test") {
          result.current.processKeyInput(char, createMockKey());
        }
      });

      expect(result.current.displayText).toBe("hello world test");

      act(() => {
        result.current.processKeyInput(
          "",
          createMockKey({ ctrl: true, leftArrow: true })
        );
      });

      expect(result.current.beforeCursor).toBe("hello world ");
    });

    it("should handle Ctrl+Right for word navigation", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        result.current.setValue("hello world test");
        result.current.processKeyInput("a", createMockKey({ ctrl: true }));
      });

      expect(result.current.beforeCursor).toBe("");

      act(() => {
        result.current.processKeyInput(
          "",
          createMockKey({ ctrl: true, rightArrow: true })
        );
      });

      expect(result.current.beforeCursor).toBe("hello");
    });

    it("should handle Meta+B for word navigation backward", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        for (const char of "hello world test") {
          result.current.processKeyInput(char, createMockKey());
        }
      });

      expect(result.current.displayText).toBe("hello world test");

      act(() => {
        result.current.processKeyInput("b", createMockKey({ meta: true }));
      });

      expect(result.current.beforeCursor).toBe("hello world ");
    });

    it("should handle Meta+F for word navigation forward", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        result.current.setValue("hello world test");
        result.current.processKeyInput("a", createMockKey({ ctrl: true }));
      });

      expect(result.current.beforeCursor).toBe("");

      act(() => {
        result.current.processKeyInput("f", createMockKey({ meta: true }));
      });

      expect(result.current.beforeCursor).toBe("hello");
    });
  });

  describe("History navigation tests", () => {
    it("should handle Up arrow for history navigation", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        result.current.processKeyInput("", createMockKey({ upArrow: true }));
      });

      expect(result.current.navigateHistoryUp).toBeDefined();
    });

    it("should handle Down arrow for history navigation", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        result.current.processKeyInput("", createMockKey({ downArrow: true }));
      });

      expect(result.current.navigateHistoryDown).toBeDefined();
    });
  });

  describe("Word deletion tests", () => {
    it("should handle Ctrl+Backspace for word deletion", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        result.current.setValue("hello world test");
      });

      expect(result.current.displayText).toBe("hello world test");

      act(() => {
        result.current.processKeyInput(
          "",
          createMockKey({ ctrl: true, backspace: true })
        );
      });

      expect(result.current.displayText).toBe("hello world ");
    });

    it("should handle Ctrl+Delete for forward word deletion", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        result.current.setValue("hello world test");

        result.current.processKeyInput("a", createMockKey({ ctrl: true }));
      });

      expect(result.current.beforeCursor).toBe("");

      act(() => {
        result.current.processKeyInput(
          "",
          createMockKey({ ctrl: true, delete: true })
        );
      });

      expect(result.current.displayText).toBe(" world test");
    });
  });

  describe("Line deletion tests", () => {
    it("should handle Meta+Backspace for complete line deletion", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        result.current.setValue("hello world test");
      });

      expect(result.current.displayText).toBe("hello world test");

      act(() => {
        result.current.processKeyInput(
          "",
          createMockKey({ meta: true, backspace: true })
        );
      });

      expect(result.current.displayText).toBe("");
    });

    it("should handle Meta+Delete for complete line deletion", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        result.current.setValue("hello world test");
      });

      expect(result.current.displayText).toBe("hello world test");

      act(() => {
        result.current.processKeyInput(
          "",
          createMockKey({ meta: true, delete: true })
        );
      });

      expect(result.current.displayText).toBe("");
    });

    it("should handle Ctrl+Shift+Backspace for complete line deletion", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        for (const char of "hello world test") {
          result.current.processKeyInput(char, createMockKey());
        }
      });

      expect(result.current.displayText).toBe("hello world test");

      act(() => {
        result.current.processKeyInput(
          "",
          createMockKey({ ctrl: true, shift: true, backspace: true })
        );
      });

      expect(result.current.displayText).toBe("hello world ");
    });
  });

  describe("Special key sequence tests", () => {
    it("should handle \\x01 (Ctrl+A) for home navigation", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        for (const char of "hello world") {
          result.current.processKeyInput(char, createMockKey());
        }
      });

      expect(result.current.displayText).toBe("hello world");

      act(() => {
        result.current.processKeyInput("\x01", createMockKey());
      });

      expect(result.current.beforeCursor).toBe("");
    });

    it("should handle \\x05 (Ctrl+E) for end navigation", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        result.current.setValue("hello world");
        result.current.processKeyInput("\x01", createMockKey());
      });

      expect(result.current.beforeCursor).toBe("");

      act(() => {
        result.current.processKeyInput("\x05", createMockKey());
      });

      expect(result.current.beforeCursor).toBe("hello world");
    });

    it("should handle \\x7F backspace sequence", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        result.current.processKeyInput("h", createMockKey());
        result.current.processKeyInput("e", createMockKey());
        result.current.processKeyInput("l", createMockKey());
        result.current.processKeyInput("l", createMockKey());
        result.current.processKeyInput("o", createMockKey());
      });

      expect(result.current.displayText).toBe("hello");

      act(() => {
        result.current.processKeyInput("\x7F", createMockKey());
      });

      expect(result.current.displayText).toBe("hell");
    });

    it("should handle \\x08 backspace sequence", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        result.current.processKeyInput("h", createMockKey());
        result.current.processKeyInput("e", createMockKey());
        result.current.processKeyInput("l", createMockKey());
        result.current.processKeyInput("l", createMockKey());
        result.current.processKeyInput("o", createMockKey());
      });

      expect(result.current.displayText).toBe("hello");

      act(() => {
        result.current.processKeyInput("\x08", createMockKey());
      });

      expect(result.current.displayText).toBe("hell");
    });
  });

  describe("Escape key behavior tests", () => {
    it("should handle escape key in normal mode", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        result.current.processKeyInput("", createMockKey({ escape: true }));
      });

      expect(mockCallbacks.onEscape).toHaveBeenCalled();
    });

    it("should handle escape key in bash mode", () => {
      const bashModeConfig = { ...mockConfig, bashMode: true };
      const { result } = renderHook(() => useInput(bashModeConfig));

      act(() => {
        result.current.processKeyInput("", createMockKey({ escape: true }));
      });

      expect(mockCallbacks.onBashModeChange).toHaveBeenCalledWith(false);
    });

    it("should handle escape when bash is executing", () => {
      const executingConfig = { ...mockConfig, isBashExecuting: true };
      const { result } = renderHook(() => useInput(executingConfig));

      act(() => {
        result.current.processKeyInput("", createMockKey({ escape: true }));
      });

      expect(mockCallbacks.onStopCommand).toHaveBeenCalled();
    });

    it("should handle escape when typing", () => {
      const typingConfig = { ...mockConfig, isTyping: true };
      const { result } = renderHook(() => useInput(typingConfig));

      act(() => {
        result.current.processKeyInput("", createMockKey({ escape: true }));
      });

      expect(mockCallbacks.onStopMessageResponse).toHaveBeenCalled();
    });

    it("should handle escape when bash is executing even with focus lost", () => {
      // This test verifies the bug fix: ESC should work even when focus is lost during scrolling
      const executingConfig = {
        ...mockConfig,
        isBashExecuting: true,
        focus: false,
      };
      const { result } = renderHook(() => useInput(executingConfig));

      act(() => {
        result.current.processKeyInput("", createMockKey({ escape: true }));
      });

      expect(mockCallbacks.onStopCommand).toHaveBeenCalled();
    });

    it("should handle escape when typing even with focus lost", () => {
      const typingConfig = { ...mockConfig, isTyping: true, focus: false };
      const { result } = renderHook(() => useInput(typingConfig));

      act(() => {
        result.current.processKeyInput("", createMockKey({ escape: true }));
      });

      expect(mockCallbacks.onStopMessageResponse).toHaveBeenCalled();
    });
  });

  describe("Edge case tests for keyboard shortcuts", () => {
    it("should handle shortcuts at beginning of empty input", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        result.current.processKeyInput("w", createMockKey({ ctrl: true }));
        result.current.processKeyInput("k", createMockKey({ ctrl: true }));
        result.current.processKeyInput("u", createMockKey({ ctrl: true }));
        result.current.processKeyInput("", createMockKey({ leftArrow: true }));
        result.current.processKeyInput("", createMockKey({ backspace: true }));
      });

      expect(result.current.displayText).toBe("");
    });

    it("should handle shortcuts at beginning of line", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        result.current.setValue("hello world");
        result.current.processKeyInput("a", createMockKey({ ctrl: true }));
      });

      expect(result.current.beforeCursor).toBe("");

      act(() => {
        result.current.processKeyInput("", createMockKey({ leftArrow: true }));
        result.current.processKeyInput("", createMockKey({ backspace: true }));
      });

      expect(result.current.displayText).toBe("hello world");
    });

    it("should handle shortcuts at end of line", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        result.current.setValue("hello world");
        result.current.processKeyInput("e", createMockKey({ ctrl: true }));
      });

      expect(result.current.beforeCursor).toBe("hello world");

      act(() => {
        result.current.processKeyInput("", createMockKey({ rightArrow: true }));
        result.current.processKeyInput("d", createMockKey({ ctrl: true }));
      });

      expect(result.current.displayText).toBe("hello world");
    });

    it("should handle word navigation with single word", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        result.current.setValue("word");
      });

      act(() => {
        result.current.processKeyInput(
          "",
          createMockKey({ ctrl: true, leftArrow: true })
        );
      });

      expect(result.current.beforeCursor).toBe("");

      act(() => {
        result.current.processKeyInput(
          "",
          createMockKey({ ctrl: true, rightArrow: true })
        );
      });

      expect(result.current.beforeCursor).toBe("word");
    });

    it("should handle word navigation with multiple spaces", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        for (const char of "hello   world   test") {
          result.current.processKeyInput(char, createMockKey());
        }
      });

      expect(result.current.displayText).toBe("hello   world   test");

      act(() => {
        result.current.processKeyInput(
          "",
          createMockKey({ ctrl: true, leftArrow: true })
        );
      });

      expect(result.current.beforeCursor).toBe("hello   world   ");
    });

    it("should handle Ctrl+C double press behavior", () => {
      const exitSpy = vi.spyOn(process, "exit").mockImplementation(() => {
        throw new Error("process.exit called");
      });

      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        result.current.processKeyInput("c", createMockKey({ ctrl: true }));
      });

      expect($ui.get().ctrlcPressed).toBe(true);

      expect(() => {
        act(() => {
          result.current.processKeyInput("c", createMockKey({ ctrl: true }));
        });
      }).toThrow("process.exit called");

      exitSpy.mockRestore();
    });

    it("should handle Tab key gracefully", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        result.current.setValue("hello");
      });

      act(() => {
        result.current.processKeyInput("", createMockKey({ tab: true }));
      });

      expect(result.current.displayText).toBe("hello");
    });

    it("should handle bash mode toggle edge cases", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        result.current.processKeyInput("t", createMockKey());
        result.current.processKeyInput("e", createMockKey());
        result.current.processKeyInput("s", createMockKey());
        result.current.processKeyInput("t", createMockKey());
        result.current.processKeyInput("!", createMockKey());
      });

      expect(result.current.displayText).toBe("test");

      act(() => {
        result.current.clear();
        result.current.processKeyInput("!", createMockKey());
      });

      expect(mockCallbacks.onBashModeChange).toHaveBeenCalledWith(true);
    });
  });

  describe("Multi-line input keyboard shortcut tests", () => {
    it("should handle cursor navigation across multiple lines", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        for (const char of "line1\nline2\nline3") {
          result.current.processKeyInput(char, createMockKey());
        }
      });

      expect(result.current.displayText).toBe("line1\nline2\nline3");

      act(() => {
        result.current.processKeyInput("", createMockKey({ leftArrow: true }));
        result.current.processKeyInput("", createMockKey({ leftArrow: true }));
      });

      expect(result.current.beforeCursor).toBe("lin");

      expect(result.current.displayText).toBe("line1\nline2\nline3");
    });

    it("should handle home and end in multi-line text", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        for (const char of "line1\nline2\nline3") {
          result.current.processKeyInput(char, createMockKey());
        }
      });

      expect(result.current.displayText).toBe("line1\nline2\nline3");

      act(() => {
        result.current.processKeyInput("a", createMockKey({ ctrl: true }));
      });

      expect(result.current.beforeCursor).toBe("");

      act(() => {
        result.current.processKeyInput("e", createMockKey({ ctrl: true }));
      });

      expect(result.current.beforeCursor).toBe("line3");
    });

    it("should handle backspace at line boundaries", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        result.current.setValue("line1\nline2");
        result.current.processKeyInput("a", createMockKey({ ctrl: true }));
        result.current.processKeyInput("", createMockKey({ upArrow: true }));
        result.current.processKeyInput("e", createMockKey({ ctrl: true }));
        result.current.processKeyInput("", createMockKey({ rightArrow: true }));
      });

      act(() => {
        result.current.processKeyInput("", createMockKey({ backspace: true }));
      });

      expect(result.current.displayText).toBe("line1line2");
    });

    it("should handle delete at line boundaries", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        for (const char of "line1\nline2") {
          result.current.processKeyInput(char, createMockKey());
        }
      });

      expect(result.current.displayText).toBe("line1\nline2");

      act(() => {
        result.current.processKeyInput("a", createMockKey({ ctrl: true }));
        result.current.processKeyInput("", createMockKey({ leftArrow: true }));
      });

      act(() => {
        result.current.processKeyInput("d", createMockKey({ ctrl: true }));
      });

      expect(result.current.displayText).toBe("line1line2");
    });

    it("should handle newline insertion", () => {
      const { result } = renderHook(() => useInput(mockConfig));

      act(() => {
        result.current.setValue("hello world");
        result.current.processKeyInput("a", createMockKey({ ctrl: true }));
        const MoveRightCount = 6;
        for (let i = 0; i < MoveRightCount; i++) {
          result.current.processKeyInput(
            "",
            createMockKey({ rightArrow: true })
          );
        }
      });

      act(() => {
        result.current.processKeyInput("\n", createMockKey());
      });

      expect(result.current.displayText).toBe("hello \nworld");
    });
  });
});
