import { logger } from "./logger.js";

export const readJson = async <T>(filePath: string): Promise<T | null> => {
  try {
    const file = Bun.file(filePath);
    if (!(await file.exists())) {
      return null;
    }
    const content = await file.text();
    return JSON.parse(content);
  } catch (error) {
    logger.warn(`Failed to read ${filePath}: ${error}`);
    return null;
  }
};

export const writeJson = async <T>(
  filePath: string,
  data: T
): Promise<boolean> => {
  try {
    const dirPath = filePath.substring(0, filePath.lastIndexOf("/"));
    if (dirPath) {
      await ensureDir(dirPath);
    }

    const jsonString = JSON.stringify(data, null, 2);
    await Bun.write(filePath, jsonString);
    return true;
  } catch (error) {
    logger.warn(`Failed to write ${filePath}: ${error}`);
    return false;
  }
};

export const ensureDir = async (dirPath: string): Promise<boolean> => {
  try {
    const tempFile = `${dirPath}/.temp_${Date.now()}`;
    await Bun.write(tempFile, "");
    await Bun.file(tempFile).delete();
    return true;
  } catch (error) {
    logger.warn(`Failed to create directory ${dirPath}: ${error}`);
    return false;
  }
};
