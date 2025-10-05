// Centralized configuration with environment overrides and sane bounds

const MIN_OUTPUT_LINES = 5;
const MAX_OUTPUT_LINES_LIMIT = 500;
const DEFAULT_OUTPUT_LINES = 5;

const parseIntEnv = (name: string, fallback: number): number => {
  const raw = process.env[name];
  if (!raw) {
    return fallback;
  }
  const parsed = Number.parseInt(raw, 10);
  if (Number.isNaN(parsed)) {
    return fallback;
  }
  return parsed;
};

/**
 * Clamps a value between a minimum and maximum value.
 * @param value - The value to clamp.
 * @param min - The minimum value.
 * @param max - The maximum value.
 * @returns The clamped value.
 */
const clamp = (value: number, min: number, max: number): number => {
  if (value < min) {
    return min;
  }
  if (value > max) {
    return max;
  }
  return value;
};

export const MAX_OUTPUT_LINES = clamp(
  parseIntEnv("MAX_OUTPUT_LINES", DEFAULT_OUTPUT_LINES),
  MIN_OUTPUT_LINES,
  MAX_OUTPUT_LINES_LIMIT
);
