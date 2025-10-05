import path from "node:path";
import type {
  PermissionConfig,
  PermissionLevel,
  PermissionResult,
  PermissionRule,
  PermissionStore,
  SessionPermission,
} from "../types/permissions.js";
import { getGlobalConfigPath, getProjectConfigPath } from "./config-paths.js";
import { logValidationErrors } from "./error-utils.js";
import { ensureDir, readJson, writeJson } from "./files.js";
import { logger } from "./logger.js";
import {
  BASH_PATTERN_REGEX,
  BASH_WILDCARD_PATTERN_REGEX,
} from "./permission-constants.js";
import {
  getValidationHelp,
  type ValidationResult,
  validateConfigFromString,
} from "./permission-schema.js";

/**
 * Regex for matching command separators (pipes, logical operators, semicolons)
 * Matches: " | ", " && ", " || ", " ; " with optional surrounding whitespace
 */
const COMMAND_SEPARATOR_REGEX = /(?:\s*\|\s*|\s*&&\s*|\s*\|\|\s*|\s*;\s*)/;

/**
 * Regex for matching whitespace characters
 */
const WHITESPACE_REGEX = /\s+/;

/**
 * Default permission configuration values
 */
const DEFAULT_PERMISSION_CONFIG = {
  default: "ask" as const,
  allow: [],
  ask: [],
  deny: [],
};

/**
 * Configuration paths for permission settings
 */
type ConfigPaths = {
  global: string;
  project: string;
};

const getConfigPaths = (): ConfigPaths => ({
  global: getGlobalConfigPath(),
  project: getProjectConfigPath(),
});

const permissionStore: PermissionStore = {
  session: new Map(),
  pending: new Map(),
};

const loadConfigFromFile = async (
  filePath: string
): Promise<Partial<PermissionConfig>> => {
  const data = await readJson<PermissionConfig>(filePath);

  if (!data) {
    return {};
  }

  const validation = validateConfigFromString(JSON.stringify(data), filePath);

  if (validation.isValid && validation.config) {
    return validation.config;
  }

  if (validation.errors && validation.errors.length > 0) {
    logValidationErrors(
      validation.errors,
      `Invalid permission config in ${filePath}`,
      logger
    );
    logger.warn(
      `   Using default configuration. Run 'terminai --help' for config format help.`
    );
  }

  return {};
};

const saveConfigToFile = async (
  filePath: string,
  config: PermissionConfig
): Promise<boolean> => {
  const validation = validateConfigFromString(JSON.stringify(config));
  if (!validation.isValid) {
    logValidationErrors(
      validation.errors || [],
      `Cannot save invalid config to ${filePath}`,
      logger
    );
    return false;
  }

  const dir = path.dirname(filePath);
  if (!(await ensureDir(dir))) {
    return false;
  }

  const success = await writeJson(filePath, config);
  if (!success) {
    logger.error(`❌ Error saving config to ${filePath}`);
    return false;
  }

  return true;
};

export const loadPermissionConfig = async (): Promise<PermissionConfig> => {
  const paths = getConfigPaths();
  const [globalConfig, projectConfig] = await Promise.all([
    loadConfigFromFile(paths.global),
    loadConfigFromFile(paths.project),
  ]);

  const merged: PermissionConfig = {
    permissions: {
      default:
        projectConfig.permissions?.default ||
        globalConfig.permissions?.default ||
        DEFAULT_PERMISSION_CONFIG.default,
      allow: [
        ...(globalConfig.permissions?.allow || []),
        ...(projectConfig.permissions?.allow || []),
      ],
      ask: [
        ...(globalConfig.permissions?.ask || []),
        ...(projectConfig.permissions?.ask || []),
      ],
      deny: [
        ...(globalConfig.permissions?.deny || []),
        ...(projectConfig.permissions?.deny || []),
      ],
    },
  };

  return merged;
};

export const savePermission = async (
  pattern: PermissionRule,
  level: PermissionLevel,
  scope: "global" | "project" = "global"
): Promise<boolean> => {
  if (level === "once") {
    return true;
  }

  const paths = getConfigPaths();
  const configFile = scope === "global" ? paths.global : paths.project;
  const currentConfig = await loadConfigFromFile(configFile);

  const config: PermissionConfig = {
    permissions: {
      default: currentConfig.permissions?.default || "ask",
      allow: currentConfig.permissions?.allow || [],
      ask: currentConfig.permissions?.ask || [],
      deny: currentConfig.permissions?.deny || [],
    },
  };

  config.permissions.allow = config.permissions.allow.filter(
    (p: PermissionRule) => p !== pattern
  );
  config.permissions.ask = config.permissions.ask.filter(
    (p: PermissionRule) => p !== pattern
  );
  config.permissions.deny = config.permissions.deny.filter(
    (p: PermissionRule) => p !== pattern
  );

  if (level === "always") {
    config.permissions.allow.push(pattern);
  } else if (level === "never") {
    config.permissions.deny.push(pattern);
  }

  return await saveConfigToFile(configFile, config);
};

export const extractBaseCommands = (command: string): string[] => {
  const trimmedCommand = command.trim();
  if (!trimmedCommand) {
    return [];
  }

  const commandParts = trimmedCommand
    .split(COMMAND_SEPARATOR_REGEX)
    .map((part) => part.trim())
    .filter((part) => part.length > 0);

  const baseCommands = commandParts
    .map((part) => {
      const words = part.split(WHITESPACE_REGEX);
      return words[0] || "";
    })
    .filter((cmd) => cmd.length > 0);

  return baseCommands;
};

export const createPermissionPatterns = (
  command: string,
  toolType = "Bash"
): PermissionRule[] => {
  const baseCommands = extractBaseCommands(command);

  if (baseCommands.length === 0) {
    return [`${toolType}(${command})`];
  }

  const patterns = baseCommands.map(
    (baseCommand) => `${toolType}(${baseCommand}:*)` as PermissionRule
  );

  return patterns;
};

const extractCommandPattern = (pattern: PermissionRule): string | null => {
  const match = pattern.match(BASH_PATTERN_REGEX);
  return match && typeof match[1] === "string" ? match[1] : null;
};

export const extractCommandPrefixFromWildcard = (
  pattern: PermissionRule
): string | null => {
  const match = pattern.match(BASH_WILDCARD_PATTERN_REGEX);
  return match?.[1] ?? null;
};

const hasWildcards = (pattern: string): boolean =>
  pattern.includes(":") || pattern.includes("*");

const isPrefixWildcard = (pattern: string): boolean => pattern.includes(":*");

const patternToRegex = (pattern: string): RegExp => {
  const escaped = pattern
    .replace(/[.*+?^${}()|[\]\\]/g, "\\$&") // Escape special chars
    .replace(/\\\*/g, ".*"); // Convert * to .*
  return new RegExp(`^${escaped}$`);
};

const matchesPattern = (command: string, pattern: PermissionRule): boolean => {
  const commandPattern = extractCommandPattern(pattern);
  if (!commandPattern) {
    return false;
  }

  if (!hasWildcards(commandPattern)) {
    return command === commandPattern;
  }

  if (isPrefixWildcard(commandPattern)) {
    const prefix = commandPattern.replace(":*", "");
    return command.startsWith(prefix);
  }

  const regex = patternToRegex(commandPattern);
  return regex.test(command);
};

export const checkPermission = async (
  command: string
): Promise<PermissionResult> => {
  const config = await loadPermissionConfig();

  const sessionKey = command.trim();
  const sessionPermission = permissionStore.session.get(sessionKey);
  if (sessionPermission && sessionPermission.level === "session") {
    return { status: "allowed", rule: sessionPermission.pattern };
  }

  for (const rule of config.permissions.deny) {
    if (matchesPattern(command, rule)) {
      return { status: "denied", rule };
    }
  }

  for (const rule of config.permissions.allow) {
    if (matchesPattern(command, rule)) {
      return { status: "allowed", rule };
    }
  }

  for (const rule of config.permissions.ask) {
    if (matchesPattern(command, rule)) {
      return { status: "ask", rule };
    }
  }

  return {
    status: config.permissions.default === "allow" ? "allowed" : "ask",
    rule: createPermissionPatterns(command)[0],
  };
};

export const storeSessionPermission = (
  command: string,
  level: PermissionLevel
): void => {
  if (level === "session") {
    const patterns = createPermissionPatterns(command);
    const pattern = patterns[0] || `Bash(${command})`;
    const sessionPermission: SessionPermission = {
      pattern,
      level,
      timestamp: Date.now(),
    };
    permissionStore.session.set(command.trim(), sessionPermission);
  }
};

export const getPermissionConfigHelp = (): string => getValidationHelp();

export const validatePermissionConfig = (config: unknown): ValidationResult =>
  validateConfigFromString(JSON.stringify(config));
