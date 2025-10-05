/**
 * Default viewport width for text buffers
 */
export const DEFAULT_VIEWPORT_WIDTH = 80;

export type TextBufferState = {
  readonly lines: readonly string[];
  readonly cursorRow: number;
  readonly cursorCol: number;
  readonly viewportWidth: number;
};

/**
 * Creates a new text buffer with the given text and viewport width
 */
export const createTextBuffer = (
  text = "",
  viewportWidth = DEFAULT_VIEWPORT_WIDTH
): TextBufferState => {
  const lines = text === "" ? [""] : text.split("\n");
  return {
    lines,
    cursorRow: 0,
    cursorCol: 0,
    viewportWidth,
  };
};

/**
 * Gets the full text content from the buffer
 */
export const getText = (state: TextBufferState): string =>
  state.lines.join("\n");
