import Conf from "conf";
import { useCallback, useEffect, useState } from "react";
import type { Attachment, HistoryState, Prompt } from "../types/messages.js";
import { getHistoryConfigDir } from "../utils/config-paths.js";
import { logger } from "../utils/logger.js";
import type { TextBufferState } from "../utils/text-buffer/text-buffer-core.js";
import { setText } from "../utils/text-buffer/text-buffer-editing.js";
import { moveCursor } from "../utils/text-buffer/text-buffer-navigation.js";

const MAX_HISTORY = 100;

const getHistoryScope = (bashMode: boolean): "bash" | "chat" =>
  bashMode ? "bash" : "chat";

type HistoryConfig = {
  bashMode: boolean;
  buffer: TextBufferState;
  setBuffer: (updater: (prev: TextBufferState) => TextBufferState) => void;
  onEndOfHistory?: (direction: "up" | "down") => void;
};

type HistoryReturn = {
  navigateHistoryUp: (force?: boolean) => void;
  navigateHistoryDown: (force?: boolean) => void;
  addToHistory: (text: string) => Promise<void>;
  resetNavigation: () => void;
  history: HistoryState;
  isLoading: boolean;
  error: string | null;
  filteredHistory: HistoryState["filteredHistory"];
  searchQuery: string;
  isFiltering: boolean;
  clearFilter: () => void;
  setSearchQuery: (query: string) => void;
};

const createConf = (): Conf =>
  new Conf({
    projectName: "terminai",
    cwd: getHistoryConfigDir(),
    configName: "history",
    fileExtension: "json",
  });

const sanitizeData = (data: unknown): Prompt[] => {
  if (!Array.isArray(data)) {
    return [];
  }

  const sanitized: Prompt[] = [];
  for (const item of data) {
    if (
      item &&
      typeof item === "object" &&
      typeof (item as Record<string, unknown>).text === "string"
    ) {
      const itemRecord = item as Record<string, unknown>;
      sanitized.push({
        text: itemRecord.text as string,
        attachments: Array.isArray(itemRecord.attachments)
          ? (itemRecord.attachments as Attachment[])
          : undefined,
      });
    }
  }
  return sanitized.slice(0, MAX_HISTORY);
};

const loadHistory = (scope: "chat" | "bash"): Promise<Prompt[]> => {
  try {
    const conf = createConf();
    const data = conf.get(scope, []) as Prompt[];
    return Promise.resolve(sanitizeData(data));
  } catch (error) {
    if (process.env.NODE_ENV !== "test") {
      logger.error(`Failed to load history for ${scope}: ${error}`);
    }
    return Promise.resolve([]);
  }
};

const saveHistory = (
  scope: "chat" | "bash",
  history: Prompt[]
): Promise<boolean> => {
  try {
    const conf = createConf();
    conf.set(scope, history.slice(0, MAX_HISTORY));
    return Promise.resolve(true);
  } catch (error) {
    if (process.env.NODE_ENV !== "test") {
      logger.error(`Failed to save history for ${scope}: ${error}`);
    }
    return Promise.resolve(false);
  }
};

const filterHistory = (history: Prompt[], searchTerm: string): Prompt[] => {
  if (!searchTerm.trim()) {
    return history;
  }
  const term = searchTerm.toLowerCase();
  return history.filter((prompt) => prompt.text.toLowerCase().startsWith(term));
};

export const useHistory = (config: HistoryConfig): HistoryReturn => {
  const { bashMode, buffer, setBuffer, onEndOfHistory } = config;

  const [history, setHistory] = useState<HistoryState>({
    historyIndex: -1,
    currentText: "",
    messageHistory: [],
    filteredHistory: [],
    searchQuery: "",
    totalHistoryCount: 0,
    hasMoreHistory: false,
    isLoadingMore: false,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadHistoryFromDisk = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const scope = getHistoryScope(bashMode);
      const items = await loadHistory(scope);
      setHistory({
        historyIndex: -1,
        currentText: "",
        messageHistory: items,
        filteredHistory: items,
        searchQuery: "",
        totalHistoryCount: items.length,
        hasMoreHistory: false,
        isLoadingMore: false,
      });
    } catch (loadError) {
      // Only set error state in non-test environments
      if (process.env.NODE_ENV !== "test") {
        setError(`Failed to load history: ${loadError}`);
      }
    } finally {
      setIsLoading(false);
    }
  }, [bashMode]);

  const addToHistory = useCallback(
    async (text: string): Promise<void> => {
      if (!text?.trim()) {
        return;
      }

      const prompt: Prompt = { text };
      const scope = getHistoryScope(bashMode);

      try {
        const fullHistory = await loadHistory(scope);
        const withoutDuplicates = fullHistory.filter(
          (p) => p.text !== prompt.text
        );
        const newHistory = [prompt, ...withoutDuplicates].slice(0, MAX_HISTORY);

        await saveHistory(scope, newHistory);

        setHistory((prev) => ({
          ...prev,
          historyIndex: -1,
          currentText: "",
          messageHistory: newHistory,
          filteredHistory: newHistory,
          searchQuery: "",
          totalHistoryCount: newHistory.length,
        }));
      } catch (addError) {
        // Only set error state in non-test environments
        if (process.env.NODE_ENV !== "test") {
          setError(`Failed to add "${text}" to history: ${addError}`);
        }
      }
    },
    [bashMode]
  );

  const setSearchQuery = useCallback((query: string) => {
    setHistory((prev) => ({
      ...prev,
      searchQuery: query,
      filteredHistory: filterHistory(prev.messageHistory, query),
    }));
  }, []);

  const clearFilter = useCallback(() => {
    setHistory((prev) => ({
      ...prev,
      searchQuery: "",
      filteredHistory: prev.messageHistory,
    }));
  }, []);

  const resetNavigation = useCallback(() => {
    setHistory((prev) => ({
      ...prev,
      historyIndex: -1,
    }));
  }, []);

  const handleFirstNavigation = useCallback(
    (current: string, filtered: Prompt[]) => {
      const newState = {
        historyIndex: 0,
        currentText: current,
        filteredHistory: filtered,
        searchQuery: current,
      };

      const prompt = filtered[0];
      if (prompt) {
        setBuffer((prev) => setText(prev, prompt.text));
        setBuffer((prev) => moveCursor(prev, "end"));
      }

      return newState;
    },
    [setBuffer]
  );

  const handleOlderNavigation = useCallback(
    (prev: HistoryState, filtered: Prompt[]) => {
      const nextIndex = prev.historyIndex + 1;
      if (nextIndex < filtered.length) {
        const newState = {
          ...prev,
          historyIndex: nextIndex,
          filteredHistory: filtered,
        };
        const prompt = filtered[nextIndex];
        if (prompt) {
          setBuffer((prevBuffer) => setText(prevBuffer, prompt.text));
          setBuffer((prevBuffer) => moveCursor(prevBuffer, "end"));
        }
        return newState;
      }
      return prev;
    },
    [setBuffer]
  );

  const navigateUp = useCallback(() => {
    setHistory((prev) => {
      const current = buffer.lines.join("\n");

      if (prev.historyIndex === -1) {
        // First navigation - filter history based on current input
        const filtered = filterHistory(prev.messageHistory, current);

        if (filtered.length === 0) {
          return prev;
        }

        const firstNav = handleFirstNavigation(current, filtered);
        return { ...prev, ...firstNav };
      }

      // Continue navigating through existing filtered history
      const result = handleOlderNavigation(prev, prev.filteredHistory);
      return result;
    });
  }, [buffer, handleFirstNavigation, handleOlderNavigation]);

  const navigateDown = useCallback(() => {
    setHistory((prev) => {
      if (prev.historyIndex === -1) {
        if (onEndOfHistory) {
          onEndOfHistory("down");
        }
        return prev;
      }

      if (prev.historyIndex === 0) {
        setBuffer((prevBuffer) => setText(prevBuffer, prev.currentText));
        setBuffer((prevBuffer) => moveCursor(prevBuffer, "end"));
        return {
          ...prev,
          historyIndex: -1,
          currentText: "",
          searchQuery: prev.currentText,
        };
      }

      const nextIndex = prev.historyIndex - 1;
      const newState = { ...prev, historyIndex: nextIndex };
      const prompt = prev.filteredHistory[nextIndex];
      if (prompt) {
        setBuffer((prevBuffer) => setText(prevBuffer, prompt.text));
        setBuffer((prevBuffer) => moveCursor(prevBuffer, "end"));
      }
      return newState;
    });
  }, [setBuffer, onEndOfHistory]);

  useEffect(() => {
    loadHistoryFromDisk();
  }, [loadHistoryFromDisk]);

  return {
    navigateHistoryUp: navigateUp,
    navigateHistoryDown: navigateDown,
    addToHistory,
    resetNavigation,
    history,
    isLoading,
    error,
    filteredHistory: history.filteredHistory,
    searchQuery: history.searchQuery,
    isFiltering: history.searchQuery.length > 0,
    clearFilter,
    setSearchQuery,
  };
};
