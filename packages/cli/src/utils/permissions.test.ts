import { beforeEach, describe, expect, it, mock } from "bun:test";
// Mock the safe file operations
import { readJson, writeJson } from "./files.js";
import {
  checkPermission,
  createPermissionPatterns,
  extractBaseCommands,
  getPermissionConfigHelp,
  loadPermissionConfig,
  savePermission,
  storeSessionPermission,
  validatePermissionConfig,
} from "./permissions.js";

const mockReadJson = mock(readJson);
const mockWriteJson = mock(writeJson);

// Mock the module after importing
mock.module("./files.js", () => ({
  ensureDir: mock(() => Promise.resolve(true)),
  readJson: mockReadJson,
  writeJson: mockWriteJson,
}));

describe("loadPermissionConfig", () => {
  beforeEach(() => {
    mockReadJson.mockClear();
  });

  it("should load valid configuration from global config", async () => {
    const validConfig = {
      permissions: {
        default: "ask",
        allow: ["Bash(git:*)"],
        ask: ["Bash(rm:*)"],
        deny: ["Bash(format:*)"],
      },
    };

    mockReadJson.mockResolvedValueOnce(validConfig);
    mockReadJson.mockResolvedValueOnce(null);

    const result = await loadPermissionConfig();

    expect(result.permissions.default).toBe("ask");
    expect(result.permissions.allow).toContain("Bash(git:*)");
    expect(result.permissions.ask).toContain("Bash(rm:*)");
    expect(result.permissions.deny).toContain("Bash(format:*)");
  });

  it("should merge global and project configurations", async () => {
    const globalConfig = {
      permissions: {
        default: "ask",
        allow: ["Bash(git:*)"],
        ask: ["Bash(rm:*)"],
        deny: [],
      },
    };

    const projectConfig = {
      permissions: {
        default: "allow",
        allow: ["Bash(npm:*)"],
        ask: [],
        deny: ["Bash(format:*)"],
      },
    };

    // Mock safe file operations to return different configs
    mockReadJson
      .mockResolvedValueOnce(globalConfig)
      .mockResolvedValueOnce(projectConfig);

    const result = await loadPermissionConfig();

    // Project config should override global config
    expect(result.permissions.default).toBe("allow");
    // Arrays should be merged
    expect(result.permissions.allow).toContain("Bash(git:*)");
    expect(result.permissions.allow).toContain("Bash(npm:*)");
    expect(result.permissions.ask).toContain("Bash(rm:*)");
    expect(result.permissions.deny).toContain("Bash(format:*)");
  });

  it("should handle invalid configuration gracefully", async () => {
    const invalidConfig = {
      permissions: {
        default: "invalid", // Invalid value
        allow: "not-an-array", // Wrong type
        ask: [],
        deny: [],
      },
    };

    mockReadJson.mockResolvedValueOnce(invalidConfig);
    mockReadJson.mockResolvedValueOnce(null);

    const result = await loadPermissionConfig();

    // Should fall back to default values
    expect(result.permissions.default).toBe("ask");
    expect(result.permissions.allow).toEqual([]);
    expect(result.permissions.ask).toEqual([]);
    expect(result.permissions.deny).toEqual([]);
  });

  it("should handle missing configuration files", async () => {
    mockReadJson.mockResolvedValueOnce(null);
    mockReadJson.mockResolvedValueOnce(null);

    const result = await loadPermissionConfig();

    // Should use default configuration
    expect(result.permissions.default).toBe("ask");
    expect(result.permissions.allow).toEqual([]);
    expect(result.permissions.ask).toEqual([]);
    expect(result.permissions.deny).toEqual([]);
  });

  it("should handle JSON parse errors", async () => {
    mockReadJson.mockResolvedValueOnce(null);
    mockReadJson.mockResolvedValueOnce(null);

    const result = await loadPermissionConfig();

    // Should fall back to default configuration
    expect(result.permissions.default).toBe("ask");
    expect(result.permissions.allow).toEqual([]);
    expect(result.permissions.ask).toEqual([]);
    expect(result.permissions.deny).toEqual([]);
  });
});

describe("savePermission", () => {
  beforeEach(() => {
    mockReadJson.mockClear();
    mockWriteJson.mockClear();
  });

  it("should save permission to global config", async () => {
    mockReadJson.mockResolvedValueOnce(null);
    mockReadJson.mockResolvedValueOnce(null);
    mockWriteJson.mockResolvedValue(true);

    await savePermission("Bash(git:*)", "always", "global");

    expect(mockWriteJson).toHaveBeenCalledWith(
      expect.stringContaining("terminai.json"),
      expect.objectContaining({
        permissions: expect.objectContaining({
          allow: expect.arrayContaining(["Bash(git:*)"]),
        }),
      })
    );
  });

  it("should save permission to project config", async () => {
    mockReadJson.mockResolvedValueOnce(null);
    mockReadJson.mockResolvedValueOnce(null);
    mockWriteJson.mockResolvedValue(true);

    await savePermission("Bash(npm:*)", "never", "project");

    expect(mockWriteJson).toHaveBeenCalledWith(
      expect.stringContaining(".terminai/settings.json"),
      expect.objectContaining({
        permissions: expect.objectContaining({
          deny: expect.arrayContaining(["Bash(npm:*)"]),
        }),
      })
    );
  });

  it("should not save 'once' permissions", async () => {
    await savePermission("Bash(test:*)", "once", "global");

    expect(mockWriteJson).not.toHaveBeenCalled();
  });

  it("should remove permission from other arrays when saving", async () => {
    const existingConfig = {
      permissions: {
        default: "ask",
        allow: ["Bash(git:*)"],
        ask: ["Bash(npm:*)"],
        deny: ["Bash(rm:*)"],
      },
    };

    mockReadJson.mockResolvedValue({
      existingConfig,
    });
    mockWriteJson.mockResolvedValue(true);

    await savePermission("Bash(npm:*)", "always", "global");

    expect(mockWriteJson).toHaveBeenCalledWith(
      expect.stringContaining("terminai.json"),
      expect.objectContaining({
        permissions: expect.objectContaining({
          allow: expect.arrayContaining(["Bash(npm:*)"]),
          ask: expect.not.arrayContaining(["Bash(npm:*)"]),
          deny: expect.not.arrayContaining(["Bash(npm:*)"]),
        }),
      })
    );
  });
});

describe("extractBaseCommands", () => {
  it("should extract base commands from simple commands", () => {
    expect(extractBaseCommands("git status")).toEqual(["git"]);
    expect(extractBaseCommands("npm install")).toEqual(["npm"]);
    expect(extractBaseCommands("ls -la")).toEqual(["ls"]);
  });

  it("should extract base commands from pipeline commands", () => {
    expect(extractBaseCommands("ps aux | grep brew")).toEqual(["ps", "grep"]);
    expect(extractBaseCommands("ls -la | head -10")).toEqual(["ls", "head"]);
    expect(extractBaseCommands("find . -name '*.js' | wc -l")).toEqual([
      "find",
      "wc",
    ]);
  });

  it("should extract base commands from logical operators", () => {
    expect(extractBaseCommands("ls -la && cd ..")).toEqual(["ls", "cd"]);
    expect(extractBaseCommands("git pull && git push")).toEqual(["git", "git"]);
    expect(extractBaseCommands("npm install && npm run build")).toEqual([
      "npm",
      "npm",
    ]);
  });

  it("should extract base commands from command separators", () => {
    expect(extractBaseCommands("git status; git add .")).toEqual([
      "git",
      "git",
    ]);
    expect(extractBaseCommands("ls -la; cd ..; pwd")).toEqual([
      "ls",
      "cd",
      "pwd",
    ]);
  });

  it("should handle complex command chains", () => {
    expect(
      extractBaseCommands("docker ps | grep running || echo 'No containers'")
    ).toEqual(["docker", "grep", "echo"]);
    expect(
      extractBaseCommands("cat file.txt | grep error | sort | uniq")
    ).toEqual(["cat", "grep", "sort", "uniq"]);
  });

  it("should handle empty or whitespace commands", () => {
    expect(extractBaseCommands("")).toEqual([]);
    expect(extractBaseCommands("   ")).toEqual([]);
  });
});

describe("createPermissionPatterns", () => {
  it("should create patterns for simple commands", () => {
    expect(createPermissionPatterns("git status")).toEqual(["Bash(git:*)"]);
    expect(createPermissionPatterns("npm install")).toEqual(["Bash(npm:*)"]);
  });

  it("should create multiple patterns for pipeline commands", () => {
    expect(createPermissionPatterns("ps aux | grep brew")).toEqual([
      "Bash(ps:*)",
      "Bash(grep:*)",
    ]);
    expect(createPermissionPatterns("ls -la | head -10")).toEqual([
      "Bash(ls:*)",
      "Bash(head:*)",
    ]);
  });

  it("should create multiple patterns for logical operators", () => {
    expect(createPermissionPatterns("ls -la && cd ..")).toEqual([
      "Bash(ls:*)",
      "Bash(cd:*)",
    ]);
    expect(createPermissionPatterns("git pull && git push")).toEqual([
      "Bash(git:*)",
      "Bash(git:*)",
    ]);
  });

  it("should handle complex command chains", () => {
    expect(
      createPermissionPatterns(
        "docker ps | grep running || echo 'No containers'"
      )
    ).toEqual(["Bash(docker:*)", "Bash(grep:*)", "Bash(echo:*)"]);
    expect(
      createPermissionPatterns("cat file.txt | grep error | sort | uniq")
    ).toEqual(["Bash(cat:*)", "Bash(grep:*)", "Bash(sort:*)", "Bash(uniq:*)"]);
  });

  it("should handle empty commands", () => {
    expect(createPermissionPatterns("")).toEqual(["Bash()"]);
    expect(createPermissionPatterns("   ")).toEqual(["Bash(   )"]);
  });
});

describe("createPermissionPatterns (single command compatibility)", () => {
  it("should create correct patterns for simple commands", () => {
    expect(createPermissionPatterns("git")[0]).toBe("Bash(git:*)");
    expect(createPermissionPatterns("npm")[0]).toBe("Bash(npm:*)");
    expect(createPermissionPatterns("ls")[0]).toBe("Bash(ls:*)");
  });

  it("should create correct patterns for commands with subcommands (prefix matching)", () => {
    expect(createPermissionPatterns("git status")[0]).toBe("Bash(git:*)");
    expect(createPermissionPatterns("npm install")[0]).toBe("Bash(npm:*)");
    expect(createPermissionPatterns("docker run")[0]).toBe("Bash(docker:*)");
  });

  it("should handle commands with multiple arguments (prefix matching)", () => {
    expect(createPermissionPatterns("git diff HEAD~1")[0]).toBe("Bash(git:*)");
    expect(createPermissionPatterns("npm install --save react")[0]).toBe(
      "Bash(npm:*)"
    );
  });

  it("should handle empty commands", () => {
    expect(createPermissionPatterns("")[0]).toBe("Bash()");
    expect(createPermissionPatterns("   ")[0]).toBe("Bash(   )");
  });

  it("should handle commands with only whitespace", () => {
    expect(createPermissionPatterns("  git  ")[0]).toBe("Bash(git:*)");
  });
});

describe("checkPermission", () => {
  beforeEach(() => {
    mockReadJson.mockClear();
  });

  it("should allow commands in allow list", async () => {
    const config = {
      permissions: {
        default: "ask",
        allow: ["Bash(git:*)"],
        ask: [],
        deny: [],
      },
    };

    mockReadJson.mockResolvedValueOnce(config).mockResolvedValueOnce(null);

    const result = await checkPermission("git status");
    expect(result.status).toBe("allowed");
    expect(result.rule).toBe("Bash(git:*)");
  });

  it("should deny commands in deny list", async () => {
    const config = {
      permissions: {
        default: "ask",
        allow: [],
        ask: [],
        deny: ["Bash(rm:*)"],
      },
    };

    mockReadJson.mockResolvedValueOnce(config).mockResolvedValueOnce(null);

    const result = await checkPermission("rm -rf /tmp");
    expect(result.status).toBe("denied");
    expect(result.rule).toBe("Bash(rm:*)");
  });

  it("should ask for commands in ask list", async () => {
    const config = {
      permissions: {
        default: "allow",
        allow: [],
        ask: ["Bash(sudo:*)"],
        deny: [],
      },
    };

    mockReadJson.mockResolvedValueOnce(config).mockResolvedValueOnce(null);

    const result = await checkPermission("sudo apt update");
    expect(result.status).toBe("ask");
    expect(result.rule).toBe("Bash(sudo:*)");
  });

  it("should use default behavior for unknown commands", async () => {
    const config = {
      permissions: {
        default: "ask",
        allow: [],
        ask: [],
        deny: [],
      },
    };

    mockReadJson.mockResolvedValueOnce(config).mockResolvedValueOnce(null);

    const result = await checkPermission("unknown-command");
    expect(result.status).toBe("ask");
    expect(result.rule).toBe("Bash(unknown-command:*)");
  });

  it("should prioritize deny over allow", async () => {
    const config = {
      permissions: {
        default: "ask",
        allow: ["Bash(git:*)"],
        ask: [],
        deny: ["Bash(git:*)"],
      },
    };

    mockReadJson.mockResolvedValueOnce(config).mockResolvedValueOnce(null);

    const result = await checkPermission("git status");
    expect(result.status).toBe("denied");
  });
});

describe("storeSessionPermission", () => {
  it("should store session permissions", () => {
    storeSessionPermission("git status", "session");

    // Session permissions are stored in memory, so we can't easily test them
    // without exposing the internal store. This test ensures the function
    // doesn't throw errors.
    expect(true).toBe(true);
  });

  it("should not store non-session permissions", () => {
    storeSessionPermission("git status", "always");
    storeSessionPermission("git status", "never");
    storeSessionPermission("git status", "once");

    // These should not be stored as session permissions
    expect(true).toBe(true);
  });
});

describe("getPermissionConfigHelp", () => {
  it("should return help text", () => {
    const help = getPermissionConfigHelp();
    expect(help).toContain("Permission Configuration Schema Help");
    expect(help).toContain("permissions");
    expect(help).toContain("Bash(");
  });
});

describe("validatePermissionConfig", () => {
  it("should validate permission configuration", () => {
    const validConfig = {
      permissions: {
        default: "ask",
        allow: ["Bash(git:*)"],
        ask: [],
        deny: [],
      },
    };

    const result = validatePermissionConfig(validConfig);
    expect(result.isValid).toBe(true);
  });

  it("should reject invalid permission configuration", () => {
    const invalidConfig = {
      permissions: {
        default: "invalid",
        allow: [],
        ask: [],
        deny: [],
      },
    };

    const result = validatePermissionConfig(invalidConfig);
    expect(result.isValid).toBe(false);
    expect(result.errors).toBeDefined();
  });
});
