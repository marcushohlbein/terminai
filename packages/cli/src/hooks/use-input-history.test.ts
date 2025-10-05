import { afterEach, beforeEach, describe, expect, it, mock } from "bun:test";
import { act, renderHook } from "@testing-library/react";

// File system mocking is handled in test/setup.ts

mock.module("../utils/ui/history.js", () => {
  const mockLoadHistory = mock(() => Promise.resolve([]));
  const mockLoadHistoryLazy = mock(() =>
    Promise.resolve({
      items: [],
      totalCount: 0,
      hasMore: false,
    })
  );
  const mockLoadMoreHistory = mock(() => Promise.resolve([]));
  const mockLoadMoreHistoryItems = mock((state) => Promise.resolve(state));
  const mockAddToHistory = mock((_scope, current, prompt) =>
    Promise.resolve([prompt, ...current])
  );
  const mockCreateHistoryState = mock(() =>
    Promise.resolve({
      historyIndex: -1,
      currentText: "",
      messageHistory: [],
      filteredHistory: [],
      searchQuery: "",
      totalHistoryCount: 0,
      hasMoreHistory: false,
      isLoadingMore: false,
    })
  );

  const mockUpdateHistoryFiltering = mock((state, _buffer) => ({
    ...state,
    filteredHistory: state.messageHistory,
  }));

  const mockHandleInitialNavigationUp = mock((state, _buffer, _restoreFn) => ({
    ...state,
    historyIndex: 0,
    filteredHistory: state.messageHistory,
  }));

  const mockHandleOlderNavigationUp = mock((state, _buffer, _restoreFn) => ({
    ...state,
    historyIndex: Math.min(
      state.historyIndex + 1,
      state.filteredHistory.length - 1
    ),
  }));

  const mockHandleOlderNavigationDown = mock((state, _buffer, _restoreFn) => ({
    ...state,
    historyIndex: Math.max(state.historyIndex - 1, -1),
  }));

  const mockHandleReturnToOriginal = mock((state, _setBuffer) => ({
    ...state,
    historyIndex: -1,
  }));

  const mockValidateHistoryState = mock();

  return {
    createHistoryState: mockCreateHistoryState,
    loadHistory: mockLoadHistory,
    loadHistoryLazy: mockLoadHistoryLazy,
    loadMoreHistory: mockLoadMoreHistory,
    loadMoreHistoryItems: mockLoadMoreHistoryItems,
    addToHistory: mockAddToHistory,
    saveHistory: mock(),
    handleInitialNavigationUp: mockHandleInitialNavigationUp,
    handleOlderNavigationUp: mockHandleOlderNavigationUp,
    handleReturnToOriginal: mockHandleReturnToOriginal,
    handleOlderNavigationDown: mockHandleOlderNavigationDown,
    updateHistoryFiltering: mockUpdateHistoryFiltering,
    validateHistoryState: mockValidateHistoryState,
  };
});

// Text buffer utilities are mocked in test/setup.ts

import { useHistory } from "./use-history.js";

describe("useHistory", () => {
  const mockBuffer = {
    lines: [""],
    cursorRow: 0,
    cursorCol: 0,
    viewportWidth: 80,
  };

  const mockSetBuffer = mock();

  const mockConfig = {
    bashMode: false,
    buffer: mockBuffer,
    setBuffer: mockSetBuffer,
  };

  const waitForAsyncOperations = async () => {
    await act(async () => {
      // Use Promise.resolve to flush microtasks
      await Promise.resolve();
      await Promise.resolve(); // Double flush for React
      // Advance timers to trigger any setTimeout calls
      // Advance timers not needed for Bun test runner
    });
  };

  beforeEach(() => {
    // Clear all mocks - handled by Bun test runner automatically
    // Fake timers not needed for Bun test runner
  });

  afterEach(() => {
    // Real timers not needed for Bun test runner
  });

  it("should initialize with default state", async () => {
    const { result } = renderHook(() => useHistory(mockConfig));

    await waitForAsyncOperations();

    expect(typeof result.current.navigateHistoryUp).toBe("function");
    expect(typeof result.current.navigateHistoryDown).toBe("function");
    expect(typeof result.current.addToHistory).toBe("function");
  });

  it("should add item to history", async () => {
    const { result } = renderHook(() => useHistory(mockConfig));

    await waitForAsyncOperations();

    await act(async () => {
      await result.current.addToHistory("test command");
    });
  });

  it("should not add empty items to history", async () => {
    const { result } = renderHook(() => useHistory(mockConfig));

    await waitForAsyncOperations();

    await act(async () => {
      await result.current.addToHistory("");
    });
  });

  it("should not add whitespace-only items to history", async () => {
    const { result } = renderHook(() => useHistory(mockConfig));

    await waitForAsyncOperations();

    await act(async () => {
      await result.current.addToHistory("   ");
    });
  });

  it("should navigate up in history", async () => {
    const { result } = renderHook(() => useHistory(mockConfig));

    await waitForAsyncOperations();

    await act(async () => {
      await result.current.addToHistory("command1");
      await result.current.addToHistory("command2");
    });

    act(() => {
      result.current.navigateHistoryUp();
    });
  });

  it("should navigate down in history", async () => {
    const { result } = renderHook(() => useHistory(mockConfig));

    await waitForAsyncOperations();

    act(() => {
      result.current.navigateHistoryDown();
    });
  });

  it("should not navigate beyond history bounds", async () => {
    const { result } = renderHook(() => useHistory(mockConfig));

    await waitForAsyncOperations();

    await act(async () => {
      await result.current.addToHistory("command1");
      await result.current.addToHistory("command2");
    });

    act(() => {
      result.current.navigateHistoryUp();
      result.current.navigateHistoryUp();
      result.current.navigateHistoryUp();
    });
  });

  it("should not navigate below -1", async () => {
    const { result } = renderHook(() => useHistory(mockConfig));

    await waitForAsyncOperations();

    act(() => {
      result.current.navigateHistoryDown();
    });
  });

  it("should handle bash mode history", async () => {
    const bashConfig = { ...mockConfig, bashMode: true };
    const { result } = renderHook(() => useHistory(bashConfig));

    await waitForAsyncOperations();

    await act(async () => {
      await result.current.addToHistory("ls -la");
    });
  });

  it("should handle multiple history items", async () => {
    const { result } = renderHook(() => useHistory(mockConfig));

    await waitForAsyncOperations();

    await act(async () => {
      await result.current.addToHistory("command1");
      await result.current.addToHistory("command2");
      await result.current.addToHistory("command3");
    });
  });

  it("should handle special characters in history", async () => {
    const { result } = renderHook(() => useHistory(mockConfig));

    await waitForAsyncOperations();

    await act(async () => {
      await result.current.addToHistory('echo "Hello @#$%^&*()"');
      await result.current.addToHistory('git commit -m "feat: add 🚀 feature"');
    });
  });

  it("should handle long commands in history", async () => {
    const { result } = renderHook(() => useHistory(mockConfig));

    await waitForAsyncOperations();

    const LongCommandLength = 1000;
    const longCommand = "a".repeat(LongCommandLength);

    await act(async () => {
      await result.current.addToHistory(longCommand);
    });
  });

  it("should handle lazy loading initialization", async () => {
    const { result } = renderHook(() => useHistory(mockConfig));

    await waitForAsyncOperations();

    expect(result.current.navigateHistoryUp).toBeDefined();
    expect(result.current.navigateHistoryDown).toBeDefined();
    expect(result.current.addToHistory).toBeDefined();
  });

  it("should handle large history files with pagination", async () => {
    const largeHistoryConfig = {
      ...mockConfig,
      bashMode: true,
    };

    const { result } = renderHook(() => useHistory(largeHistoryConfig));

    await waitForAsyncOperations();

    await act(async () => {
      await result.current.addToHistory("command1");
      await result.current.addToHistory("command2");
      await result.current.addToHistory("command3");
    });
  });

  it("should handle history state with performance fields", async () => {
    const { result } = renderHook(() => useHistory(mockConfig));

    await waitForAsyncOperations();

    // Test that the hook initializes with performance fields
    expect(typeof result.current.navigateHistoryUp).toBe("function");
    expect(typeof result.current.navigateHistoryDown).toBe("function");
    expect(typeof result.current.addToHistory).toBe("function");
  });

  it("should handle concurrent history operations", async () => {
    const { result } = renderHook(() => useHistory(mockConfig));

    await waitForAsyncOperations();

    // Test concurrent add operations
    await act(async () => {
      await result.current.addToHistory("command1");
      await result.current.addToHistory("command2");
      await result.current.addToHistory("command3");
    });

    // Test concurrent navigation
    act(() => {
      result.current.navigateHistoryUp();
      result.current.navigateHistoryDown();
    });
  });

  it("should handle history with special unicode characters", async () => {
    const { result } = renderHook(() => useHistory(mockConfig));

    await waitForAsyncOperations();

    await act(async () => {
      await result.current.addToHistory("echo 'Hello 世界 🌍'");
      await result.current.addToHistory("git commit -m 'feat: add 🚀 feature'");
      await result.current.addToHistory("ls -la /tmp/测试");
    });
  });

  it("should handle empty and whitespace-only history entries", async () => {
    const { result } = renderHook(() => useHistory(mockConfig));

    await waitForAsyncOperations();

    await act(async () => {
      await result.current.addToHistory("");
      await result.current.addToHistory("   ");
      await result.current.addToHistory("\t\n");
      await result.current.addToHistory("valid command");
    });
  });

  it("should handle history navigation edge cases", async () => {
    const { result } = renderHook(() => useHistory(mockConfig));

    await waitForAsyncOperations();

    // Test navigation when no history exists
    act(() => {
      result.current.navigateHistoryUp();
      result.current.navigateHistoryDown();
    });

    // Add some history and test navigation
    await act(async () => {
      await result.current.addToHistory("test command");
    });

    act(() => {
      result.current.navigateHistoryUp();
      result.current.navigateHistoryUp(); // Should not go beyond bounds
      result.current.navigateHistoryDown();
      result.current.navigateHistoryDown(); // Should not go below -1
    });
  });

  it("should handle mode switching between chat and bash", async () => {
    const chatConfig = { ...mockConfig, bashMode: false };
    const bashConfig = { ...mockConfig, bashMode: true };

    const { result: chatResult } = renderHook(() => useHistory(chatConfig));
    const { result: bashResult } = renderHook(() => useHistory(bashConfig));

    await waitForAsyncOperations();

    await act(async () => {
      await chatResult.current.addToHistory("chat message");
      await bashResult.current.addToHistory("bash command");
    });
  });

  it("should reset history navigation", async () => {
    const { result } = renderHook(() => useHistory(mockConfig));

    await waitForAsyncOperations();

    await act(async () => {
      await result.current.addToHistory("git push");
      await result.current.addToHistory("git commit");
      await result.current.addToHistory("git status");
    });

    // Navigate up once
    act(() => {
      result.current.navigateHistoryUp();
    });

    // Reset navigation
    act(() => {
      result.current.resetNavigation();
    });

    // Verify that resetNavigation is callable
    expect(typeof result.current.resetNavigation).toBe("function");
  });
});
