import type { ValidationResult } from "./permission-schema.js";

/**
 * Creates a standardized validation error result
 */
export const createValidationError = (errors: string[]): ValidationResult => ({
  isValid: false,
  errors,
});

/**
 * Creates a standardized validation success result
 */
export const createValidationSuccess = (): ValidationResult => ({
  isValid: true,
});

/**
 * Processes Zod errors into standardized format
 */
export const processZodErrors = (error: unknown): string[] => {
  if (error && typeof error === "object" && "issues" in error) {
    const zodError = error as {
      issues: Array<{ path: string[]; message: string }>;
    };
    return zodError.issues.map((err) => {
      const path = err.path.length > 0 ? err.path.join(".") : "root";
      return `${path}: ${err.message}`;
    });
  }
  return ["Unknown validation error"];
};

/**
 * Logs validation errors with consistent formatting
 */
export const logValidationErrors = (
  errors: string[],
  context: string,
  logger: { warn: (message: string) => void }
): void => {
  logger.warn(`⚠️  ${context}:`);
  for (const error of errors) {
    logger.warn(`   ${error}`);
  }
};
