/**
 * Permission configuration validation using Zod
 * Lightweight implementation without classes
 */

import { z } from "zod";
import type { PermissionConfig } from "../types/permissions.js";
import {
  createValidationError,
  createValidationSuccess,
  processZodErrors,
} from "./error-utils.js";
import { PERMISSION_ERRORS } from "./permission-constants.js";

/**
 * Validation result with detailed error information
 */
export type ValidationResult = {
  isValid: boolean;
  errors?: string[];
  warnings?: string[];
};

/**
 * Permission mode schema
 */
const PermissionModeSchema = z.enum(["allow", "ask", "deny"]);

/**
 * Permission rule schema - validates Bash() format
 */
const PermissionRuleSchema = z
  .string()
  .regex(/^Bash\(.+\)$/, PERMISSION_ERRORS.invalidFormat);

/**
 * Permission configuration schema
 */
const PermissionConfigSchema = z.object({
  permissions: z.object({
    default: PermissionModeSchema,
    allow: z.array(PermissionRuleSchema),
    ask: z.array(PermissionRuleSchema),
    deny: z.array(PermissionRuleSchema),
  }),
});

/**
 * Validate a permission configuration object against the schema
 */
const validateConfig = (config: unknown): ValidationResult => {
  try {
    PermissionConfigSchema.parse(config);
    return createValidationSuccess();
  } catch (error) {
    if (error instanceof z.ZodError) {
      return createValidationError(processZodErrors(error));
    }
    return createValidationError([PERMISSION_ERRORS.unknownValidation]);
  }
};

/**
 * Validate and parse a JSON string containing permission configuration.
 */
export const validateConfigFromString = (
  jsonString: string,
  filePath?: string
): ValidationResult & { config?: PermissionConfig } => {
  try {
    const parsed = JSON.parse(jsonString);
    const validation = validateConfig(parsed);

    if (validation.isValid) {
      return {
        ...validation,
        config: parsed as PermissionConfig,
      };
    }

    return {
      ...validation,
      errors: validation.errors?.map(
        (error) => `${filePath ? `[${filePath}] ` : ""}${error}`
      ),
    };
  } catch (parseError) {
    const errorMessage =
      parseError instanceof Error ? parseError.message : "Unknown parse error";
    return {
      isValid: false,
      errors: [
        `${filePath ? `[${filePath}] ` : ""}JSON parse error: ${errorMessage}`,
      ],
    };
  }
};

/**
 * Get human-readable error messages for common validation issues
 */
export const getValidationHelp = (): string =>
  `
Permission Configuration Schema Help:

Required structure:
{
  "permissions": {
    "default": "ask" | "allow" | "deny",
    "allow": ["Bash(command:pattern)", ...],
    "ask": ["Bash(command:pattern)", ...],
    "deny": ["Bash(command:pattern)", ...]
  }
}

Permission rule format:
- Must start with "Bash(" and end with ")"
- Command pattern inside parentheses
- Examples: "Bash(git:*)", "Bash(npm install:*)", "Bash(rm -rf:*)"

Default values:
- "ask": Prompt user for permission (recommended)
- "allow": Automatically allow commands
- "deny": Automatically deny commands

Arrays can be empty: []
`.trim();
