/**
 * Permission system types based on Claude Code's permission model
 */

type PermissionMode = "allow" | "ask" | "deny";

export type PermissionRule = string;

export type PermissionLevel =
  | "once"
  | "session"
  | "always"
  | "never"
  | "auto-run-all";

export type PermissionConfig = {
  permissions: {
    default: PermissionMode;
    allow: PermissionRule[];
    ask: PermissionRule[];
    deny: PermissionRule[];
  };
};

export type PermissionResult = {
  status: "allowed" | "denied" | "ask";
  rule?: PermissionRule;
};

export type PermissionChoice = {
  label: string;
  value: PermissionLevel;
};

export type PendingPermission = {
  commandId: string;
  command: string;
  pattern: PermissionRule;
  isBashMode?: boolean;
};

export type SessionPermission = {
  pattern: PermissionRule;
  level: PermissionLevel;
  timestamp: number;
};

export type PermissionStore = {
  session: Map<string, SessionPermission>;
  pending: Map<string, PendingPermission>;
};
