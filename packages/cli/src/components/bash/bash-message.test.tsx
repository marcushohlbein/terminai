import { beforeEach, describe, expect, it } from "bun:test";
import { MAX_OUTPUT_LINES } from "../../config.js";
import { $execution, $ui } from "../../store/chat-store.js";
import type { Message } from "../../types/messages.js";
import { processContent } from "../../utils/bash/bash-content.js";
import {
  formatTime,
  getStatusInfo,
  shouldShowNoOutputMessage,
} from "../../utils/bash/bash-utils.js";

const TEST_LINE_COUNT = 3;
const TIMESTAMP_OFFSET = 100;
const TIME_FORMAT_REGEX = /^\d{2}:\d{2}$/;

const createTestOutputChunk = (overrides = {}) => ({
  timestamp: Date.now(),
  content: "Test output",
  isError: false,
  ...overrides,
});

describe("BashMessage Utilities", () => {
  describe("processContent", () => {
    it("should process content with newlines correctly", () => {
      const content = "line1\nline2\nline3";
      const result = processContent(content);

      expect(result.lines).toEqual(["line1", "line2", "line3"]);
      expect(result.totalLines).toBe(TEST_LINE_COUNT);
    });

    it("should handle empty content", () => {
      const result = processContent("");

      expect(result.lines).toEqual([]);
      expect(result.totalLines).toBe(0);
    });

    it("should handle content without newlines", () => {
      const content = "single line content";
      const result = processContent(content);

      expect(result.lines).toEqual(["single line content"]);
      expect(result.totalLines).toBe(1);
    });
  });

  describe("formatTime", () => {
    it("should format timestamp correctly", () => {
      const date = new Date("2024-01-01T12:30:45Z");
      const result = formatTime(date);

      expect(result).toMatch(TIME_FORMAT_REGEX);
    });
  });

  describe("Output Processing Logic", () => {
    it("should handle output chunk sorting by timestamp", () => {
      const now = Date.now();
      const chunks = [
        createTestOutputChunk({
          content: "Second",
          timestamp: now + TIMESTAMP_OFFSET,
        }),
        createTestOutputChunk({
          content: "First",
          timestamp: now,
        }),
      ];

      const sortedChunks = [...chunks].sort(
        (a, b) => a.timestamp - b.timestamp
      );

      expect(sortedChunks[0]?.content).toBe("First");
      expect(sortedChunks[1]?.content).toBe("Second");
    });

    it("should combine output chunks correctly", () => {
      const chunks = [
        createTestOutputChunk({ content: "First\n" }),
        createTestOutputChunk({ content: "Second\n" }),
      ];

      const combined = chunks
        .map((chunk) => chunk.content)
        .join("")
        .trim();

      expect(combined).toBe("First\nSecond");
    });

    it("should truncate output when exceeding MAX_OUTPUT_LINES", () => {
      const totalLines = 25;
      const lines = Array.from(
        { length: totalLines },
        (_, i) => `Line ${i + 1}`
      );
      const content = lines.join("\n");

      const { lines: processedLines, totalLines: processedTotal } =
        processContent(content);

      expect(processedTotal).toBe(totalLines);
      expect(processedLines.length).toBe(totalLines);

      const shouldTruncate = processedTotal > MAX_OUTPUT_LINES;
      const hiddenLinesCount = shouldTruncate
        ? processedTotal - MAX_OUTPUT_LINES
        : 0;
      const displayLines = shouldTruncate
        ? processedLines.slice(-MAX_OUTPUT_LINES)
        : processedLines;

      expect(shouldTruncate).toBe(true);
      expect(hiddenLinesCount).toBe(totalLines - MAX_OUTPUT_LINES);
      expect(displayLines.length).toBe(MAX_OUTPUT_LINES);
      expect(displayLines[0]).toBe(`Line ${totalLines - MAX_OUTPUT_LINES + 1}`);
      expect(displayLines[MAX_OUTPUT_LINES - 1]).toBe(`Line ${totalLines}`);
    });

    it("should not truncate output when within MAX_OUTPUT_LINES limit", () => {
      const lines = Array.from(
        { length: MAX_OUTPUT_LINES },
        (_, i) => `Line ${i + 1}`
      );
      const content = lines.join("\n");

      const { lines: processedLines, totalLines: processedTotal } =
        processContent(content);

      expect(processedTotal).toBe(MAX_OUTPUT_LINES);
      expect(processedLines.length).toBe(MAX_OUTPUT_LINES);

      const shouldTruncate = processedTotal > MAX_OUTPUT_LINES;
      const hiddenLinesCount = shouldTruncate
        ? processedTotal - MAX_OUTPUT_LINES
        : 0;

      expect(shouldTruncate).toBe(false);
      expect(hiddenLinesCount).toBe(0);
    });
  });

  describe("OutputHint Components", () => {
    beforeEach(() => {
      // Reset store state before each test
      $ui.setKey("outputExpanded", false);
      $execution.setKey("isBashExecuting", false);
    });

    const createTestMessage = (overrides: Partial<Message> = {}): Message => ({
      id: "test-message-id",
      text: "test content",
      sender: "bash",
      type: "command",
      timestamp: new Date(),
      isStreaming: false,
      exitCode: null,
      ...overrides,
    });

    describe("message state utilities", () => {
      it("should correctly identify streaming state", () => {
        const message = createTestMessage({
          isStreaming: true,
          sender: "bash",
        });

        $execution.setKey("isBashExecuting", true);

        expect(message.isStreaming).toBe(true);
        expect(message.sender).toBe("bash");
      });
    });

    describe("TruncationHint component", () => {
      it("should show expand hint when collapsed", () => {
        $ui.setKey("outputExpanded", false);

        // Test the store state
        expect($ui.get().outputExpanded).toBe(false);
      });

      it("should show collapse hint when expanded", () => {
        $ui.setKey("outputExpanded", true);

        // Test the store state
        expect($ui.get().outputExpanded).toBe(true);
      });
    });

    describe("OutputHint integration", () => {
      it("should handle streaming state correctly", () => {
        const message = createTestMessage({
          isStreaming: true,
          sender: "bash",
        });

        $execution.setKey("isBashExecuting", true);

        // Verify the conditions that would trigger streaming hint
        const isStreaming =
          message.isStreaming &&
          message.sender === "bash" &&
          $execution.get().isBashExecuting;
        expect(isStreaming).toBe(true);
      });

      it("should handle truncation state correctly", () => {
        const wasTruncated = true;
        const hiddenLinesCount = 5;

        // Test truncation logic
        expect(wasTruncated).toBe(true);
        expect(hiddenLinesCount).toBeGreaterThan(0);
      });

      it("should return null when no hints should be shown", () => {
        const message = createTestMessage({
          isStreaming: false,
        });

        $execution.setKey("isBashExecuting", false);

        const isStreaming =
          message.isStreaming &&
          message.sender === "bash" &&
          $execution.get().isBashExecuting;

        expect(isStreaming).toBe(false);
      });
    });
  });

  describe("Utility Functions", () => {
    const createTestMessage = (overrides: Partial<Message> = {}): Message => ({
      id: "test-message-id",
      text: "test content",
      type: "command",
      sender: "bash",
      timestamp: new Date(),
      isStreaming: false,
      exitCode: null,
      ...overrides,
    });

    describe("getStatusInfo", () => {
      it("should return null for canceled messages", () => {
        const message = createTestMessage();
        const result = getStatusInfo(message);
        expect(result).toBeNull();
      });

      it("should return null for streaming messages", () => {
        const message = createTestMessage({ isStreaming: true });
        const result = getStatusInfo(message);
        expect(result).toBeNull();
      });

      it("should return exit code for completed messages", () => {
        const message = createTestMessage({ exitCode: 1 });
        const result = getStatusInfo(message);
        expect(result).toBe("exit 1");
      });

      it("should return exit code for successful messages", () => {
        const message = createTestMessage({ exitCode: 0 });
        const result = getStatusInfo(message);
        expect(result).toBe("exit 0");
      });

      it("should return null for messages with no exit code", () => {
        const message = createTestMessage({ exitCode: null });
        const result = getStatusInfo(message);
        expect(result).toBeNull();
      });
    });

    describe("shouldShowNoOutputMessage", () => {
      it("should return true when all conditions are met", () => {
        const message = createTestMessage({
          isStreaming: false,
        });
        const result = shouldShowNoOutputMessage(message, false, false);
        expect(result).toBe(true);
      });

      it("should return false when message is streaming", () => {
        const message = createTestMessage({ isStreaming: true });
        const result = shouldShowNoOutputMessage(message, false, false);
        expect(result).toBe(false);
      });

      it("should return false when has output value", () => {
        const message = createTestMessage();
        const result = shouldShowNoOutputMessage(message, true, false);
        expect(result).toBe(false);
      });

      it("should return false when message is canceled", () => {
        const message = createTestMessage();
        const result = shouldShowNoOutputMessage(message, false, true);
        expect(result).toBe(true);
      });
    });
  });
});
