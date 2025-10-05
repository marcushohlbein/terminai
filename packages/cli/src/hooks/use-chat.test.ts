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

const MOCK_DELAY = 100;
const EXPECTED_MESSAGE_COUNT = 4;
const LONG_MESSAGE_LENGTH = 1000;
const ADDITIONAL_DELAY = 10;

const mockExecuteCommand = mock();
const mockStopCurrentCommand = mock();

mock.module("../utils/chat.js", () => ({
  calculateResponseDelay: mock(() => MOCK_DELAY),
  createBotMessage: mock((text: string) => ({
    id: `bot-${Date.now()}`,
    text,
    sender: "bot",
    timestamp: new Date(),
    type: "chat",
  })),
  createUserMessage: mock((text: string) => ({
    id: `user-${Date.now()}`,
    text,
    sender: "user",
    timestamp: new Date(),
    type: "chat",
  })),
  getResponse: mock(() => "Test response"),
}));

import { chatActions } from "../store/chat-store.js";
import { useChat } from "./use-chat.js";

mock.module("./use-bash.js", () => ({
  useBash: mock(() => ({
    executeBashCommand: mockExecuteCommand,
    stopCommand: mockStopCurrentCommand,
    isBashRunning: false,
    bashExecution: {
      executeCommand: mockExecuteCommand,
      stopCurrentCommand: mockStopCurrentCommand,
      isRunning: false,
    },
  })),
}));

describe("useChat", () => {
  beforeEach(() => {
    // Clear all mocks - handled by Bun test runner automatically
    // Fake timers not needed for Bun test runner
    mockExecuteCommand.mockReturnValue("test-command-id");
    // Reset observable state
    chatActions.clearMessages();
    chatActions.setTyping(false);
    chatActions.setBashMode(false);
    chatActions.setBashExecuting(false);
  });

  afterEach(() => {
    // Real timers not needed for Bun test runner
    // Clear timers not needed for Bun test runner
  });

  it("should initialize with default state", () => {
    const { result } = renderHook(() => useChat());

    expect(result.current.messages).toEqual([]);
    expect(result.current.isTyping).toBe(false);
    expect(result.current.isBashExecuting).toBe(false);
    expect(result.current.bashMode).toBe(false);
    expect(typeof result.current.sendMessage).toBe("function");
    expect(typeof result.current.executeBashCommand).toBe("function");
    expect(typeof result.current.setBashMode).toBe("function");
    expect(typeof result.current.stopCommand).toBe("function");
    expect(typeof result.current.stopMessageResponse).toBe("function");
  });

  it("should send a message", async () => {
    const { result } = renderHook(() => useChat());

    act(() => {
      result.current.sendMessage("Hello, world!");
    });

    // Check that user message is added immediately
    expect(result.current.messages).toHaveLength(1);
    const firstMessage = result.current.messages[0];
    expect(firstMessage?.text).toBe("Hello, world!");
    expect(firstMessage?.sender).toBe("user");
    expect(result.current.isTyping).toBe(true);

    // Wait for the actual delay
    await new Promise((resolve) =>
      setTimeout(resolve, MOCK_DELAY + ADDITIONAL_DELAY)
    );

    expect(result.current.messages).toHaveLength(2);
    const secondMessage = result.current.messages[1];
    expect(secondMessage?.text).toBe("Test response");
    expect(secondMessage?.sender).toBe("bot");
    expect(result.current.isTyping).toBe(false);
  });

  it("should not send empty messages", () => {
    const { result } = renderHook(() => useChat());

    act(() => {
      result.current.sendMessage("");
    });

    expect(result.current.messages).toHaveLength(0);
  });

  it("should not send whitespace-only messages", () => {
    const { result } = renderHook(() => useChat());

    act(() => {
      result.current.sendMessage("   ");
    });

    expect(result.current.messages).toHaveLength(0);
  });

  it("should execute bash command", () => {
    const { result } = renderHook(() => useChat());

    act(() => {
      result.current.executeBashCommand("ls -la");
    });

    expect(mockExecuteCommand).toHaveBeenCalledWith("ls -la");
    expect(typeof result.current.executeBashCommand).toBe("function");
  });

  it("should set bash mode", () => {
    const { result } = renderHook(() => useChat());

    act(() => {
      result.current.setBashMode(true);
    });

    expect(result.current.bashMode).toBe(true);

    act(() => {
      result.current.setBashMode(false);
    });

    expect(result.current.bashMode).toBe(false);
  });

  it("should stop command", () => {
    const { result } = renderHook(() => useChat());

    act(() => {
      result.current.stopCommand();
    });

    expect(mockStopCurrentCommand).toHaveBeenCalled();
    expect(typeof result.current.stopCommand).toBe("function");
  });

  it("should stop message response", () => {
    const { result } = renderHook(() => useChat());

    act(() => {
      result.current.stopMessageResponse();
    });

    expect(result.current.isTyping).toBe(false);
  });

  it("should handle multiple messages", async () => {
    const { result } = renderHook(() => useChat());

    act(() => {
      result.current.sendMessage("First message");
    });

    // Wait for the actual delay
    await new Promise((resolve) =>
      setTimeout(resolve, MOCK_DELAY + ADDITIONAL_DELAY)
    );

    act(() => {
      result.current.sendMessage("Second message");
    });

    // Wait for the actual delay
    await new Promise((resolve) =>
      setTimeout(resolve, MOCK_DELAY + ADDITIONAL_DELAY)
    );

    expect(result.current.messages).toHaveLength(EXPECTED_MESSAGE_COUNT);
    const firstMsg = result.current.messages[0];
    const thirdMsg = result.current.messages[2];
    expect(firstMsg?.text).toBe("First message");
    expect(thirdMsg?.text).toBe("Second message");
  });

  it("should maintain message order", async () => {
    const { result } = renderHook(() => useChat());

    act(() => {
      result.current.sendMessage("Message 1");
    });

    // Wait for the actual delay
    await new Promise((resolve) =>
      setTimeout(resolve, MOCK_DELAY + ADDITIONAL_DELAY)
    );

    act(() => {
      result.current.sendMessage("Message 2");
    });

    // Wait for the actual delay
    await new Promise((resolve) =>
      setTimeout(resolve, MOCK_DELAY + ADDITIONAL_DELAY)
    );

    const messages = result.current.messages;
    expect(messages).toHaveLength(EXPECTED_MESSAGE_COUNT);
    const msg0 = messages[0];
    const msg1 = messages[1];
    const msg2 = messages[2];
    expect(msg0?.sender).toBe("user");
    expect(msg1?.sender).toBe("bot");
    expect(msg2?.sender).toBe("user");
    const msg3 = messages[3];
    expect(msg3?.sender).toBe("bot");
  });

  it("should handle special characters in messages", async () => {
    const { result } = renderHook(() => useChat());

    const specialMessage = "Message with @#$%^&*() and emojis 🚀🎉";

    act(() => {
      result.current.sendMessage(specialMessage);
    });

    // Wait for the actual delay
    await new Promise((resolve) =>
      setTimeout(resolve, MOCK_DELAY + ADDITIONAL_DELAY)
    );

    const specialMsg = result.current.messages[0];
    expect(specialMsg?.text).toBe(specialMessage);
  });

  it("should handle long messages", async () => {
    const { result } = renderHook(() => useChat());

    const longMessage = "A".repeat(LONG_MESSAGE_LENGTH);

    act(() => {
      result.current.sendMessage(longMessage);
    });

    // Wait for the actual delay
    await new Promise((resolve) =>
      setTimeout(resolve, MOCK_DELAY + ADDITIONAL_DELAY)
    );

    const longMsg = result.current.messages[0];
    expect(longMsg?.text).toBe(longMessage);
  });
});
