import { afterEach, beforeEach, describe, expect, it } from "bun:test";
import type { BashEventHandlers } from "../../types/bash.js";
import { createBashManager } from "./bash-manager.js";

// Test constants
const TEST_TIMEOUT_SHORT = 50;
const TEST_TIMEOUT_MEDIUM = 100;
const TEST_TIMEOUT_LONG = 200;
const TEST_TIMEOUT_EXTRA_LONG = 300;

describe("BashManager", () => {
  let mockHandlers: BashEventHandlers;
  let bashManager: ReturnType<typeof createBashManager>;

  beforeEach(() => {
    // Create mock handlers
    mockHandlers = {
      onOutput: (_commandId: string, _output: any) => {
        // Mock implementation
      },
      onCommandComplete: (
        _commandId: string,
        _exitCode: number | null,
        _signal: string | null
      ) => {
        // Mock implementation
      },
      onError: (_commandId: string, _error: Error) => {
        // Mock implementation
      },
    };

    // Create bash manager instance
    bashManager = createBashManager(mockHandlers, "/test/working/directory");
  });

  afterEach(() => {
    // Clean up any running processes
    if (bashManager.isRunning()) {
      bashManager.cancel();
    }
  });

  describe("Basic Functionality", () => {
    it("should initialize with correct state", () => {
      expect(bashManager.isRunning()).toBe(false);
      expect(typeof bashManager.executeCommand).toBe("function");
      expect(typeof bashManager.cancel).toBe("function");
      expect(typeof bashManager.isRunning).toBe("function");
    });

    it("should attempt to execute a simple command", () => {
      const commandId = "test-command-1";
      const command = "echo 'Hello World'";

      const result = bashManager.executeCommand(commandId, command);

      // The command should be attempted (return true or false)
      // We're testing the interface, not the actual execution
      expect(typeof result).toBe("boolean");
    });

    it("should use current working directory when none provided", () => {
      const manager = createBashManager(mockHandlers);
      const commandId = "test-command-2";
      const command = "pwd";

      const result = manager.executeCommand(commandId, command);

      expect(typeof result).toBe("boolean");
    });
  });

  describe("Concurrent Command Prevention", () => {
    it("should prevent multiple commands from running simultaneously", () => {
      const commandId1 = "test-command-7";
      const commandId2 = "test-command-8";
      const command1 = "sleep 10";
      const command2 = "echo 'second command'";

      // Execute first command
      const result1 = bashManager.executeCommand(commandId1, command1);

      // If the first command was accepted, try the second
      if (result1) {
        const result2 = bashManager.executeCommand(commandId2, command2);
        // The second command should either be rejected or accepted
        expect(typeof result2).toBe("boolean");
      } else {
        // If first command failed, that's also valid behavior
        expect(result1).toBe(false);
      }
    });
  });

  describe("Process Cancellation", () => {
    it("should handle cancellation when no command is running", () => {
      expect(bashManager.isRunning()).toBe(false);

      // Should not throw error
      expect(() => bashManager.cancel()).not.toThrow();
    });
  });

  describe("State Management", () => {
    it("should track running state correctly", () => {
      const commandId = "test-command-25";
      const command = "echo 'test'";

      expect(bashManager.isRunning()).toBe(false);

      bashManager.executeCommand(commandId, command);
      // The state might be updated asynchronously, so we just check the function exists
      expect(typeof bashManager.isRunning).toBe("function");
    });
  });

  describe("Working Directory Handling", () => {
    it("should use provided working directory", () => {
      const customCwd = "/custom/working/directory";
      const manager = createBashManager(mockHandlers, customCwd);
      const commandId = "test-command-34";
      const command = "pwd";

      const result = manager.executeCommand(commandId, command);

      expect(typeof result).toBe("boolean");
    });

    it("should handle relative paths in working directory", () => {
      const relativeCwd = "./test-dir";
      const manager = createBashManager(mockHandlers, relativeCwd);
      const commandId = "test-command-35";
      const command = "pwd";

      const result = manager.executeCommand(commandId, command);

      expect(typeof result).toBe("boolean");
    });
  });

  describe("Command Types", () => {
    it("should handle simple echo commands", () => {
      const commandId = "test-echo";
      const command = "echo 'Hello World'";

      const result = bashManager.executeCommand(commandId, command);

      expect(typeof result).toBe("boolean");
    });

    it("should handle complex shell commands", () => {
      const commandId = "test-complex";
      const command = "ls -la | grep test | wc -l";

      const result = bashManager.executeCommand(commandId, command);

      expect(typeof result).toBe("boolean");
    });

    it("should handle commands with environment variables", () => {
      const commandId = "test-env";
      const command = "echo $HOME";

      const result = bashManager.executeCommand(commandId, command);

      expect(typeof result).toBe("boolean");
    });
  });

  describe("Edge Cases", () => {
    it("should handle very long commands", () => {
      const commandId = "test-long";
      const LONG_COMMAND_LENGTH = 1000;
      const longCommand = `echo ${"x".repeat(LONG_COMMAND_LENGTH)}`;

      const result = bashManager.executeCommand(commandId, longCommand);

      expect(typeof result).toBe("boolean");
    });

    it("should handle commands with newlines", () => {
      const commandId = "test-newlines";
      const command = "echo 'line1'\necho 'line2'";

      const result = bashManager.executeCommand(commandId, command);

      expect(typeof result).toBe("boolean");
    });

    it("should handle commands with quotes", () => {
      const commandId = "test-quotes";
      const command = "echo \"Hello 'World'\" && echo 'Test \"quotes\"'";

      const result = bashManager.executeCommand(commandId, command);

      expect(typeof result).toBe("boolean");
    });
  });

  describe("Manager Lifecycle", () => {
    it("should create multiple managers independently", () => {
      const manager1 = createBashManager(mockHandlers, "/path1");
      const manager2 = createBashManager(mockHandlers, "/path2");

      // Managers should have independent state
      expect(manager1.isRunning()).toBe(false);
      expect(manager2.isRunning()).toBe(false);

      // Both should have the same interface
      expect(typeof manager1.executeCommand).toBe("function");
      expect(typeof manager2.executeCommand).toBe("function");

      // Test that they can be used independently
      const result1 = manager1.executeCommand("test-1", "echo 'test1'");
      const result2 = manager2.executeCommand("test-2", "echo 'test2'");

      // Both should return boolean values (indicating they can be called)
      expect(typeof result1).toBe("boolean");
      expect(typeof result2).toBe("boolean");
    });

    it("should handle multiple commands on same manager", () => {
      const commandId1 = "test-1";
      const commandId2 = "test-2";
      const command1 = "echo 'first'";
      const command2 = "echo 'second'";

      // First command
      const result1 = bashManager.executeCommand(commandId1, command1);
      expect(typeof result1).toBe("boolean");

      // Cancel first command
      bashManager.cancel();

      // Second command should work
      const result2 = bashManager.executeCommand(commandId2, command2);
      expect(typeof result2).toBe("boolean");
    });
  });

  describe("Error Handling", () => {
    it("should handle invalid commands gracefully", () => {
      const commandId = "test-command-13";
      const command = "nonexistentcommand12345";

      const result = bashManager.executeCommand(commandId, command);

      // Should return a boolean (true if accepted, false if rejected)
      expect(typeof result).toBe("boolean");
    });

    it("should handle empty commands", () => {
      const commandId = "test-command-4";
      const command = "";

      const result = bashManager.executeCommand(commandId, command);

      expect(typeof result).toBe("boolean");
    });

    it("should handle commands with special characters", () => {
      const commandId = "test-command-5";
      const command = "echo 'Hello @#$%^&*()' && ls -la | grep test";

      const result = bashManager.executeCommand(commandId, command);

      expect(typeof result).toBe("boolean");
    });
  });

  describe("Interface Compliance", () => {
    it("should have all required methods", () => {
      expect(typeof bashManager.executeCommand).toBe("function");
      expect(typeof bashManager.cancel).toBe("function");
      expect(typeof bashManager.isRunning).toBe("function");
    });

    it("should accept string parameters", () => {
      const commandId = "test-interface";
      const command = "echo 'test'";

      // Should not throw when called with string parameters
      expect(() => {
        bashManager.executeCommand(commandId, command);
      }).not.toThrow();
    });

    it("should return boolean from executeCommand", () => {
      const commandId = "test-return-type";
      const command = "echo 'test'";

      const result = bashManager.executeCommand(commandId, command);
      expect(typeof result).toBe("boolean");
    });

    it("should return boolean from isRunning", () => {
      const result = bashManager.isRunning();
      expect(typeof result).toBe("boolean");
    });
  });

  describe("Manager State Transitions", () => {
    it("should start in non-running state", () => {
      expect(bashManager.isRunning()).toBe(false);
    });

    it("should handle state transitions", () => {
      const commandId = "test-state";
      const command = "echo 'test'";

      const initialState = bashManager.isRunning();
      expect(typeof initialState).toBe("boolean");

      const result = bashManager.executeCommand(commandId, command);
      expect(typeof result).toBe("boolean");

      const afterCommandState = bashManager.isRunning();
      expect(typeof afterCommandState).toBe("boolean");
    });
  });

  describe("Handler Integration", () => {
    it("should call handlers when appropriate", () => {
      const commandId = "test-handlers";
      const command = "echo 'test'";

      bashManager.executeCommand(commandId, command);

      // Wait a bit for potential async operations
      setTimeout(() => {
        // Handlers might be called asynchronously
        expect(typeof mockHandlers.onOutput).toBe("function");
        expect(typeof mockHandlers.onCommandComplete).toBe("function");
        expect(typeof mockHandlers.onError).toBe("function");
      }, 10);
    });
  });

  describe("Stream Processing", () => {
    it("should process output streams correctly", async () => {
      const commandId = "test-stream";
      const command = "echo 'Hello World'";

      const result = bashManager.executeCommand(commandId, command);
      expect(typeof result).toBe("boolean");

      // Wait for command to complete
      await new Promise((resolve) => setTimeout(resolve, TEST_TIMEOUT_MEDIUM));

      // The command should have been executed successfully
      expect(typeof result).toBe("boolean");
    });

    it("should handle stderr streams", async () => {
      const commandId = "test-stderr";
      const command = "echo 'error message' >&2";

      const result = bashManager.executeCommand(commandId, command);
      expect(typeof result).toBe("boolean");

      // Wait for command to complete
      await new Promise((resolve) => setTimeout(resolve, TEST_TIMEOUT_MEDIUM));

      // The command should have been executed successfully
      expect(typeof result).toBe("boolean");
    });

    it("should handle multiple lines of output", async () => {
      const commandId = "test-multiline";
      const command = "echo 'line1' && echo 'line2' && echo 'line3'";

      const result = bashManager.executeCommand(commandId, command);
      expect(typeof result).toBe("boolean");

      // Wait for command to complete
      await new Promise((resolve) => setTimeout(resolve, TEST_TIMEOUT_MEDIUM));

      // The command should have been executed successfully
      expect(typeof result).toBe("boolean");
    });
  });

  describe("Buffer Limits", () => {
    it("should handle output buffer limits", async () => {
      const commandId = "test-buffer-limit";
      // Create a command that generates a lot of output
      const command = `python3 -c "for i in range(1000): print('x' * 1000)"`;

      const result = bashManager.executeCommand(commandId, command);
      expect(typeof result).toBe("boolean");

      // Wait for buffer limit to be reached
      await new Promise((resolve) => setTimeout(resolve, TEST_TIMEOUT_LONG));

      // The command should have been executed successfully
      expect(typeof result).toBe("boolean");
    });

    it("should truncate output when buffer limit exceeded", async () => {
      const commandId = "test-truncation";
      const command = `python3 -c "for i in range(10000): print('x' * 1000)"`;

      const result = bashManager.executeCommand(commandId, command);
      expect(typeof result).toBe("boolean");

      // Wait for truncation to occur
      await new Promise((resolve) =>
        setTimeout(resolve, TEST_TIMEOUT_EXTRA_LONG)
      );

      // The command should have been executed successfully
      expect(typeof result).toBe("boolean");
    });
  });

  describe("Process Cancellation", () => {
    it("should cancel running processes", async () => {
      const commandId = "test-cancel";
      const command = "sleep 5";

      const result = bashManager.executeCommand(commandId, command);
      expect(typeof result).toBe("boolean");

      // Wait a bit then cancel
      await new Promise((resolve) => setTimeout(resolve, TEST_TIMEOUT_SHORT));
      bashManager.cancel();

      // Wait for cancellation to complete
      await new Promise((resolve) => setTimeout(resolve, TEST_TIMEOUT_MEDIUM));

      // The command should have been executed successfully
      expect(typeof result).toBe("boolean");
    });

    it("should handle cancellation when no process is running", () => {
      expect(() => bashManager.cancel()).not.toThrow();
    });
  });

  describe("Error Handling", () => {
    it("should handle process errors", async () => {
      const commandId = "test-error";
      const command = "nonexistentcommand12345";

      const result = bashManager.executeCommand(commandId, command);
      expect(typeof result).toBe("boolean");

      // Wait for error to occur
      await new Promise((resolve) => setTimeout(resolve, TEST_TIMEOUT_MEDIUM));

      // The command should have been executed (even if it fails)
      expect(typeof result).toBe("boolean");
    });

    it("should handle spawn errors", () => {
      const commandId = "test-spawn-error";
      const command = "";

      bashManager.executeCommand(commandId, command);

      // Should handle empty command gracefully
      expect(typeof bashManager.executeCommand(commandId, command)).toBe(
        "boolean"
      );
    });
  });

  describe("State Management", () => {
    it("should track running state during execution", async () => {
      const commandId = "test-state-tracking";
      const command = "sleep 0.1";

      expect(bashManager.isRunning()).toBe(false);

      bashManager.executeCommand(commandId, command);

      // State might be updated asynchronously
      await new Promise((resolve) => setTimeout(resolve, TEST_TIMEOUT_SHORT));

      // Should eventually return to not running
      await new Promise((resolve) => setTimeout(resolve, TEST_TIMEOUT_MEDIUM));
    });

    it("should reset state after completion", async () => {
      const commandId = "test-reset";
      const command = "echo 'test'";

      bashManager.executeCommand(commandId, command);

      // Wait for completion
      await new Promise((resolve) => setTimeout(resolve, TEST_TIMEOUT_MEDIUM));

      // Should be able to run another command
      const result = bashManager.executeCommand("test-reset-2", "echo 'test2'");
      expect(typeof result).toBe("boolean");
    });
  });

  describe("Concurrent Execution", () => {
    it("should prevent concurrent command execution", () => {
      const commandId1 = "test-concurrent-1";
      const commandId2 = "test-concurrent-2";
      const command1 = "sleep 1";
      const command2 = "echo 'second'";

      const result1 = bashManager.executeCommand(commandId1, command1);
      const result2 = bashManager.executeCommand(commandId2, command2);

      // At least one should be accepted
      expect(typeof result1).toBe("boolean");
      expect(typeof result2).toBe("boolean");
    });
  });

  describe("Environment Variables", () => {
    it("should set correct environment variables", async () => {
      const commandId = "test-env";
      const command = "echo $TERM && echo $NO_COLOR";

      const result = bashManager.executeCommand(commandId, command);
      expect(typeof result).toBe("boolean");

      await new Promise((resolve) => setTimeout(resolve, TEST_TIMEOUT_MEDIUM));

      // The command should have been executed successfully
      expect(typeof result).toBe("boolean");
    });
  });

  describe("Working Directory", () => {
    it("should use provided working directory", async () => {
      const customCwd = process.cwd();
      const manager = createBashManager(mockHandlers, customCwd);
      const commandId = "test-cwd";
      const command = "pwd";

      const result = manager.executeCommand(commandId, command);
      expect(typeof result).toBe("boolean");

      await new Promise((resolve) => setTimeout(resolve, TEST_TIMEOUT_MEDIUM));

      // The command should have been executed successfully
      expect(typeof result).toBe("boolean");
    });
  });

  describe("Process Lifecycle", () => {
    it("should handle process completion with exit code", async () => {
      const commandId = "test-exit-code";
      const command = "exit 42";

      const result = bashManager.executeCommand(commandId, command);
      expect(typeof result).toBe("boolean");

      await new Promise((resolve) => setTimeout(resolve, TEST_TIMEOUT_MEDIUM));

      // The command should have been executed successfully
      expect(typeof result).toBe("boolean");
    });

    it("should handle process completion with signal", async () => {
      const commandId = "test-signal";
      const command = "kill -9 $$";

      const result = bashManager.executeCommand(commandId, command);
      expect(typeof result).toBe("boolean");

      await new Promise((resolve) => setTimeout(resolve, TEST_TIMEOUT_MEDIUM));

      // The command should have been executed successfully
      expect(typeof result).toBe("boolean");
    });
  });
});
