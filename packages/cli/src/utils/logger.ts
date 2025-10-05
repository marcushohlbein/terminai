import pino from "pino";

const logLevel = (process.env.LOG_LEVEL as pino.Level) ?? "info";

export const logger = pino(
  {
    level: logLevel,
    transport:
      process.env.NODE_ENV === "development"
        ? {
            target: "pino-pretty",
            options: {
              colorize: true,
              translateTime: "SYS:standard",
              ignore: "pid,hostname",
            },
          }
        : undefined,
    formatters: {
      level: (label) => ({ level: label.toUpperCase() }),
    },
  },
  process.stderr
);
