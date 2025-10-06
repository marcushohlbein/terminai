// DOM setup for tests - ensure this runs before any tests
console.log("Setting up DOM environment for tests...");

// Type definitions for fallback DOM objects
type FallbackDocument = {
  createElement: () => Record<string, never>;
  querySelector: () => null;
  querySelectorAll: () => never[];
  addEventListener: () => void;
  removeEventListener: () => void;
  body: Record<string, never>;
};

type FallbackWindow = {
  addEventListener: () => void;
  removeEventListener: () => void;
  document: FallbackDocument;
};

// Force DOM setup regardless of current state
try {
  const { JSDOM } = require("jsdom");
  const dom = new JSDOM("<!DOCTYPE html><html><body></body></html>", {
    url: "http://localhost",
    pretendToBeVisual: true,
    resources: "usable",
  });

  // Set all DOM globals
  globalThis.window = dom.window as Window & typeof globalThis;
  globalThis.document = dom.window.document;
  globalThis.navigator = dom.window.navigator;
  globalThis.HTMLElement = dom.window.HTMLElement;
  globalThis.Element = dom.window.Element;
  globalThis.Node = dom.window.Node;
  globalThis.Event = dom.window.Event;
  globalThis.EventTarget = dom.window.EventTarget;
  globalThis.MouseEvent = dom.window.MouseEvent;
  globalThis.KeyboardEvent = dom.window.KeyboardEvent;

  console.log("DOM environment setup complete");
} catch (error) {
  console.error("Failed to setup JSDOM:", error);
  // Fallback: create minimal DOM-like objects
  globalThis.document = {
    createElement: () => ({}),
    querySelector: () => null,
    querySelectorAll: () => [],
    addEventListener: () => {
      // No-op for test environment
    },
    removeEventListener: () => {
      // No-op for test environment
    },
    body: {},
  } as FallbackDocument;
  globalThis.window = {
    addEventListener: () => {
      // No-op for test environment
    },
    removeEventListener: () => {
      // No-op for test environment
    },
    document: globalThis.document,
  } as FallbackWindow;
  console.log("Using fallback DOM environment");
}
