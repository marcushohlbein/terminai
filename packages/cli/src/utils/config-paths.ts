import os from "node:os";
import path from "node:path";

/**
 * Gets the configuration directory for terminai
 * Follows XDG Base Directory specification
 * @returns The configuration directory path
 */
const getConfigDir = (): string => {
  const xdgConfigHome = process.env.XDG_CONFIG_HOME;
  if (xdgConfigHome) {
    return path.join(xdgConfigHome, "terminai");
  }
  return path.join(os.homedir(), ".config", "terminai");
};

/**
 * Gets the global config file path
 * @returns The path to the global terminai.json config file
 */
export const getGlobalConfigPath = (): string => {
  const configDir = getConfigDir();
  return path.join(configDir, "terminai.json");
};

/**
 * Gets the project-local config file path
 * @returns The path to the project-local settings.json file
 */
export const getProjectConfigPath = (): string => ".terminai/settings.json";

/**
 * Gets the history file config directory
 * @returns The directory path for history files
 */
export const getHistoryConfigDir = (): string => getConfigDir();
