import { nanoid } from "nanoid";
import { BOT_RESPONSES } from "../data/responses.js";
import type { Message } from "../types/messages.js";

const MIN_RESPONSE_DELAY = 500;
const MAX_RESPONSE_DELAY = 1000;

export const getResponse = (): string =>
  BOT_RESPONSES[Math.floor(Math.random() * BOT_RESPONSES.length)];

/**
 * Common message factory to eliminate duplication
 */
const createMessage = (
  text: string,
  sender: Message["sender"],
  type: Message["type"] = "chat",
  isStreaming = false
): Message => ({
  id: nanoid(),
  text: text.trim(),
  timestamp: new Date(),
  sender,
  type,
  isStreaming,
});

export const createUserMessage = (text: string): Message =>
  createMessage(text, "user");

export const createBotMessage = (text: string): Message =>
  createMessage(text, "bot");

export const calculateResponseDelay = (): number =>
  MIN_RESPONSE_DELAY +
  Math.random() * (MAX_RESPONSE_DELAY - MIN_RESPONSE_DELAY);
