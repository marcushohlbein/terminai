// DOM setup for tests - ensure this runs before any tests
console.log("Setting up DOM environment for tests...");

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
    addEventListener: () => {},
    removeEventListener: () => {},
    body: {},
  } as any;
  globalThis.window = {
    addEventListener: () => {},
    removeEventListener: () => {},
    document: globalThis.document,
  } as any;
  console.log("Using fallback DOM environment");
}
