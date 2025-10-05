#!/usr/bin/env bun
import { render } from "ink";
import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import App from "./app.js";
import { logger } from "./utils/logger.js";

function startInteractiveMode() {
  const isStdinTty = process.stdin.isTTY;
  const isStdoutTty = process.stdout.isTTY;
  if (!(isStdinTty && isStdoutTty)) {
    logger.error("terminai requires a proper terminal environment.");
    logger.warn(
      "Please run in a terminal that supports TTY and raw input mode."
    );
    logger.info("If you're running in a CI/CD environment, this is expected.");
    process.exit(1);
  }

  if (process.stdout.isTTY) {
    process.stdout.write("\x1Bc");
  }

  process.on("uncaughtException", (error) => {
    logger.error(`Uncaught Exception: ${error.message}`);
  });

  process.on("unhandledRejection", (reason) => {
    const message = reason instanceof Error ? reason.message : String(reason);
    logger.error(`Unhandled Rejection: ${message}`);
  });

  try {
    render(<App />, {
      exitOnCtrlC: false,
    });
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : "Unknown error";
    logger.error(`Failed to start interactive mode: ${errorMessage}`);
    logger.warn("Please run in a terminal that supports raw input mode.");
    process.exit(1);
  }
}

// CLI setup with yargs
yargs(hideBin(process.argv))
  .scriptName("terminai")
  .usage("$0 [command] [options]")
  .command(
    "*",
    "Start interactive Terminal AI mode (default)",
    () => {
      // No options needed for default command
    },
    () => {
      startInteractiveMode();
    }
  )
  .command(
    "chat",
    "Start interactive chat mode",
    () => {
      // No options needed for chat command
    },
    () => {
      startInteractiveMode();
    }
  )
  .command(
    "version",
    "Show version information",
    () => {
      // No options needed for version command
    },
    async () => {
      try {
        const packageFile = Bun.file(
          new URL("../package.json", import.meta.url)
        );
        const packageJson = await packageFile.json();
        logger.info(`terminai CLI v${packageJson.version}`);
      } catch {
        logger.info("terminai CLI v1.0.0");
      }
    }
  )
  .command(
    "help",
    "Show help information",
    () => {
      // No options needed for help command
    },
    () => {
      logger.info("terminai CLI - Terminal AI Assistant");
      logger.info("");
      logger.info("Commands:");
      logger.info(
        "  terminai                Start interactive Terminal AI mode (default)"
      );
      logger.info("  terminai chat           Start interactive chat mode");
      logger.info("  terminai version        Show version information");
      logger.info("  terminai help           Show this help message");
      logger.info("");
      logger.info("Options:");
      logger.info("  -h, --help              Show help");
      logger.info("");
    }
  )
  .help("h")
  .alias("h", "help")
  .version(false).argv;
