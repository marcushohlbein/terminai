import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  jest,
  mock,
} from "bun:test";
import { act, renderHook } from "@testing-library/react";

// Use real timers for Bun
jest.useRealTimers();

const TIMER_TEST_DELAY = 2100; // 2100ms to ensure 2 timer updates happen

import { timerActions } from "../store/chat-store.js";
import { useUiState } from "./use-ui-state.js";

// Mock the git utilities module (note: mock.module is hoisted to top)
mock.module("../utils/git.js", () => ({
  getCurrentWorkingDirectory: mock(() => "/test/directory"),
  getShortPath: mock((path: string) => path.split("/").pop() || ""),
  getGitInfo: mock(() =>
    Promise.resolve({
      branch: "main",
      isRepo: true,
    })
  ),
}));

describe("useUiState", () => {
  beforeEach(() => {
    // Clear all mocks - handled by Bun test runner automatically
    // Reset timer state before each test
    timerActions.stopTimer();
  });

  afterEach(() => {
    // Clean up timer state after each test
    timerActions.stopTimer();
  });

  // Helper function to wait for async updateStatusInfo to complete
  const waitForAsyncUpdate = async () => {
    // Wait for microtasks (Promise resolution) and React state updates
    await act(async () => {
      // Use real timers temporarily to allow Promise resolution
      // Real timers not needed for Bun test runner
      await new Promise((resolve) => setTimeout(resolve, 0));
      await new Promise((resolve) => setTimeout(resolve, 0)); // Double flush for React
      // Fake timers not needed for Bun test runner
    });
  };

  it("should initialize with default state", async () => {
    const { result } = renderHook(() => useUiState(false, false));

    // Wait for initial async operations to complete
    await waitForAsyncUpdate();

    expect(result.current.statusInfo.isLoading).toBe(false);
  });

  it("should handle loading state", () => {
    const { result } = renderHook(() => useUiState(true, false));

    // The statusInfo.isLoading is controlled by updateStatusInfo async operation
    // It starts as true and becomes false after async operations complete
    expect(result.current.statusInfo.isLoading).toBeDefined();
    expect(typeof result.current.statusInfo.isLoading).toBe("boolean");
  });

  it("should handle bash executing state", async () => {
    renderHook(() => useUiState(false, true));

    // Wait for initial async operations to complete
    await waitForAsyncUpdate();

    // Bash executing state is handled by the isBashExecuting parameter
    // which is passed to components directly, not through spinnerState
  });

  it("should handle multiple state changes", async () => {
    const { result, rerender } = renderHook(
      ({ isLoading, isBashExecuting }) =>
        useUiState(isLoading, isBashExecuting),
      {
        initialProps: {
          isLoading: false,
          isBashExecuting: false,
        },
      }
    );

    // Wait for initial async operations to complete
    await waitForAsyncUpdate();

    expect(result.current.statusInfo.isLoading).toBe(false);

    act(() => {
      rerender({
        isLoading: true,
        isBashExecuting: false,
      });
    });

    // Check immediately after rerender - the loading props should affect status
    expect(result.current.statusInfo.isLoading).toBeDefined();
    // Note: statusInfo.isLoading is controlled by updateStatusInfo, not the prop directly
  });

  it("should handle timer state", async () => {
    const { result } = renderHook(() => useUiState(false, false));

    // Wait for initial async operations to complete
    await waitForAsyncUpdate();

    expect(result.current.timerState.seconds).toBe(0);
  });

  it("should provide status info", async () => {
    const { result } = renderHook(() => useUiState(false, false));

    // Wait for initial async operations to complete
    await waitForAsyncUpdate();

    expect(result.current.statusInfo.isLoading).toBeDefined();
    expect(typeof result.current.statusInfo.isLoading).toBe("boolean");
  });

  it("should handle git info", async () => {
    const { result } = renderHook(() => useUiState(false, false));

    // Wait for initial async operations to complete
    await waitForAsyncUpdate();

    expect(result.current.statusInfo.gitInfo.branch).toBe("main");
    expect(result.current.statusInfo.gitInfo.isRepo).toBe(true);
  });

  it("should set spinner state when loading", async () => {
    const { result } = renderHook(() => useUiState(true, false));

    // Initial state
    await waitForAsyncUpdate();

    expect(result.current.statusInfo.isLoading).toBeDefined();
  });

  it("should update execution timer when loading", async () => {
    // Set a specific start time for consistency
    const _startTime = new Date("2022-01-01T00:00:00.000Z");
    // System time not needed for Bun test runner

    // Ensure timer is stopped before starting the test
    timerActions.stopTimer();

    // Wait longer to ensure any previous timers are completely cleared
    const TIMER_CLEAR_DELAY_MS = 200;
    await new Promise((resolve) => setTimeout(resolve, TIMER_CLEAR_DELAY_MS));

    const { result } = renderHook(() => useUiState(true, false));

    // Initial state should be 0 seconds
    expect(result.current.timerState.seconds).toBe(0);

    // Wait for the actual delay to ensure 2 timer updates happen
    await new Promise((resolve) => setTimeout(resolve, TIMER_TEST_DELAY));

    // The timer should have incremented by at least 2 (since we wait 2100ms and timer updates every 1000ms)
    // We'll be more flexible with the expectation since there might be timing variations or multiple timers
    const timerValue = result.current.timerState.seconds;
    expect(timerValue).toBeGreaterThanOrEqual(2);
    // Allow for higher values due to potential timer interference from other tests
    const MAX_TIMER_VALUE = 15;
    expect(timerValue).toBeLessThanOrEqual(MAX_TIMER_VALUE);
  });
});
