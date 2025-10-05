/**
 * Permission constants shared across validation and permission logic
 * This file contains only constants needed by multiple modules
 */

/**
 * Regex pattern for extracting command from Bash permission rules
 * Matches: "Bash(command:pattern)" -> captures "command:pattern"
 */
export const BASH_PATTERN_REGEX = /^Bash\((.+)\)$/;

/**
 * Regex pattern for extracting command prefix from wildcard patterns
 * Matches: "Bash(command:*)" -> captures "command"
 */
export const BASH_WILDCARD_PATTERN_REGEX = /^Bash\((.+):\*\)$/;

/**
 * Common error messages for permission validation
 */
export const PERMISSION_ERRORS = {
  invalidFormat:
    "Invalid permission rule format. Expected format: 'Bash(command:pattern)'",
  emptyCommand: "Empty command pattern in rule",
  nestedParentheses: "Nested parentheses are not allowed",
  unknownValidation: "Unknown validation error",
} as const;
