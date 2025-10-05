import simpleGit from "simple-git";

export type GitInfo = {
  branch: string | null;
  isRepo: boolean;
};

export const getGitInfo = async (
  cwd: string = process.cwd()
): Promise<GitInfo> => {
  try {
    const git = simpleGit(cwd);
    const isRepo = await git.checkIsRepo();
    if (!isRepo) {
      return { branch: null, isRepo: false };
    }

    const branch = await git.revparse(["--abbrev-ref", "HEAD"]);
    return { branch: branch || null, isRepo: true };
  } catch {
    return { branch: null, isRepo: false };
  }
};

export const getCurrentWorkingDirectory = (): string => process.cwd();

export const getShortPath = (fullPath: string): string => {
  const home = process.env.HOME || process.env.USERPROFILE || "";
  if (home && fullPath.startsWith(home)) {
    return fullPath.replace(home, "~");
  }
  return fullPath;
};
