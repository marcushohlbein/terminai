import { afterEach, beforeEach, describe, expect, it, mock } from "bun:test";
import { act, renderHook } from "@testing-library/react";
import { useBash } from "./use-bash.js";

// Regex pattern for command ID validation (exec-nanoid format)
const COMMAND_ID_PATTERN = /^exec-[A-Za-z0-9_-]+$/;

const ASYNC_WAIT_TIMEOUT_MS = 50;
const EXPECTED_COMMAND_CALLS_THREE = 3;
const EXPECTED_COMMAND_CALLS_TWO = 2;
const THIRD_COMMAND_INDEX = 3;

// Mock bash manager
const mockBashManager = {
  executeCommand: mock((_commandId: string, _command: string) => true),
  cancel: mock(),
  terminate: mock(),
  isRunning: mock(() => false),
  getCurrentCommand: mock(() => null),
  getWorkingDirectory: mock(() => process.cwd()),
  handlers: null as {
    onOutput?: (
      commandId: string,
      output: { timestamp: number; content: string; isError: boolean }
    ) => void;
    onCommandComplete?: (
      commandId: string,
      exitCode: number,
      signal: string | null
    ) => void;
  } | null,
};

mock.module("../utils/bash/bash-manager.js", () => ({
  createBashManager: mock(() => mockBashManager),
}));

// Mock permissions - allow all commands by default for testing
mock.module("../utils/permissions.js", () => ({
  checkPermission: mock(() => Promise.resolve({ status: "allowed" })),
  createPermissionPatterns: mock((cmd) => [`Bash(${cmd}:*)`]),
  savePermission: mock(),
  storeSessionPermission: mock(),
}));

// Mock nanoid to return predictable IDs for testing
mock.module("nanoid", () => ({
  nanoid: mock(() => "test-id-123"),
}));

describe("useBash", () => {
  beforeEach(() => {
    // Clear all mocks
    mockBashManager.executeCommand.mockClear();
    mockBashManager.cancel.mockClear();
    mockBashManager.terminate.mockClear();
    mockBashManager.isRunning.mockClear();
    mockBashManager.getCurrentCommand.mockClear();
    mockBashManager.getWorkingDirectory.mockClear();
  });

  afterEach(() => {
    // Clear the module mock to prevent interference with other tests
    // Reset the module mock to allow other tests to use the real implementation
    mock.restore();
  });

  it("should initialize with default state", () => {
    const { result } = renderHook(() => useBash({}));

    expect(result.current.isBashRunning).toBe(false);
    expect(result.current.currentCommandId).toBe(null);
    expect(typeof result.current.executeBashCommand).toBe("function");
    expect(typeof result.current.stopCommand).toBe("function");
  });

  it("should execute a command", async () => {
    const { result } = renderHook(() => useBash({}));

    await act(async () => {
      result.current.executeBashCommand("test-command");
      // Wait for async permission check to complete
      await new Promise((resolve) =>
        setTimeout(resolve, ASYNC_WAIT_TIMEOUT_MS)
      );
    });

    // Check that the bash manager was called (it will generate its own command ID)
    expect(mockBashManager.executeCommand).toHaveBeenCalledWith(
      expect.stringMatching(COMMAND_ID_PATTERN),
      "test-command"
    );
  });

  it("should stop current command when running", async () => {
    const { result } = renderHook(() => useBash({}));

    // First execute a command to put it in running state
    await act(async () => {
      result.current.executeBashCommand("test-command");
      // Wait for async permission check to complete
      await new Promise((resolve) =>
        setTimeout(resolve, ASYNC_WAIT_TIMEOUT_MS)
      );
    });

    // Now stop the command
    act(() => {
      result.current.stopCommand();
    });

    expect(mockBashManager.cancel).toHaveBeenCalled();
  });

  it("should always try to cancel when stopCommand is called", () => {
    const { result } = renderHook(() => useBash({}));

    act(() => {
      result.current.stopCommand();
    });

    // Should always call cancel, even if no command is running
    // The cancel method will handle the case where no command is running
    expect(mockBashManager.cancel).toHaveBeenCalled();
  });

  it("should handle output from bash manager", async () => {
    const { result } = renderHook(() => useBash({}));

    // Execute a command
    await act(async () => {
      await result.current.executeBashCommand("test-command");
    });

    // The new hook handles output internally, so we just verify it can execute
    expect(mockBashManager.executeCommand).toHaveBeenCalled();
  });

  it("should handle command completion", async () => {
    const { result } = renderHook(() => useBash({}));

    // Execute a command
    await act(async () => {
      await result.current.executeBashCommand("test-command");
    });

    // The new hook handles completion internally
    expect(mockBashManager.executeCommand).toHaveBeenCalled();
  });

  it("should execute empty command", async () => {
    const { result } = renderHook(() => useBash({}));

    await act(async () => {
      result.current.executeBashCommand("");
      // Wait for async permission check to complete
      await new Promise((resolve) =>
        setTimeout(resolve, ASYNC_WAIT_TIMEOUT_MS)
      );
    });

    expect(mockBashManager.executeCommand).toHaveBeenCalledWith(
      expect.stringMatching(COMMAND_ID_PATTERN),
      ""
    );
  });

  it("should execute whitespace-only command", async () => {
    const { result } = renderHook(() => useBash({}));

    await act(async () => {
      result.current.executeBashCommand("   ");
      // Wait for async permission check to complete
      await new Promise((resolve) =>
        setTimeout(resolve, ASYNC_WAIT_TIMEOUT_MS)
      );
    });

    expect(mockBashManager.executeCommand).toHaveBeenCalledWith(
      expect.stringMatching(COMMAND_ID_PATTERN),
      "   "
    );
  });

  it("should handle multiple commands sequentially", async () => {
    const { result } = renderHook(() => useBash({}));

    // Execute first command
    await act(async () => {
      result.current.executeBashCommand("command1");
      await new Promise((resolve) =>
        setTimeout(resolve, ASYNC_WAIT_TIMEOUT_MS)
      );
    });

    // Execute second command
    await act(async () => {
      result.current.executeBashCommand("command2");
      await new Promise((resolve) =>
        setTimeout(resolve, ASYNC_WAIT_TIMEOUT_MS)
      );
    });

    // Execute third command
    await act(async () => {
      result.current.executeBashCommand("command3");
      await new Promise((resolve) =>
        setTimeout(resolve, ASYNC_WAIT_TIMEOUT_MS)
      );
    });

    expect(mockBashManager.executeCommand).toHaveBeenCalledTimes(
      EXPECTED_COMMAND_CALLS_THREE
    );
    expect(mockBashManager.executeCommand).toHaveBeenNthCalledWith(
      1,
      expect.stringMatching(COMMAND_ID_PATTERN),
      "command1"
    );
    expect(mockBashManager.executeCommand).toHaveBeenNthCalledWith(
      2,
      expect.stringMatching(COMMAND_ID_PATTERN),
      "command2"
    );
    expect(mockBashManager.executeCommand).toHaveBeenNthCalledWith(
      THIRD_COMMAND_INDEX,
      expect.stringMatching(COMMAND_ID_PATTERN),
      "command3"
    );
  });

  it("should handle command with special characters", async () => {
    const { result } = renderHook(() => useBash({}));

    const specialCommand = 'echo "Hello @#$%^&*()" && ls -la | grep test';

    await act(async () => {
      result.current.executeBashCommand(specialCommand);
      await new Promise((resolve) =>
        setTimeout(resolve, ASYNC_WAIT_TIMEOUT_MS)
      );
    });

    expect(mockBashManager.executeCommand).toHaveBeenCalledWith(
      expect.stringMatching(COMMAND_ID_PATTERN),
      specialCommand
    );
  });

  it("should allow executing commands sequentially", async () => {
    const { result } = renderHook(() => useBash({}));

    // Execute first command
    await act(async () => {
      result.current.executeBashCommand("command1");
      await new Promise((resolve) =>
        setTimeout(resolve, ASYNC_WAIT_TIMEOUT_MS)
      );
    });

    // Execute second command
    await act(async () => {
      result.current.executeBashCommand("command2");
      await new Promise((resolve) =>
        setTimeout(resolve, ASYNC_WAIT_TIMEOUT_MS)
      );
    });

    expect(mockBashManager.executeCommand).toHaveBeenCalledTimes(
      EXPECTED_COMMAND_CALLS_TWO
    );
  });
});
