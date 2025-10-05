export type OutputChunk = {
  timestamp: number;
  content: string;
  isError: boolean;
};

export type Message = {
  id: string;
  text: string;
  timestamp: Date;
  sender: "user" | "bot" | "bash";
  type: "command" | "output" | "chat";
  isStreaming: boolean;
  exitCode?: number | null;
  signal?: string | null;
  outputChunks?: OutputChunk[];
  outputHead?: string;
  rejectionReason?: "user" | "permission";
  isDenied?: boolean;
};

export type Attachment = {
  kind: string;
  value: unknown;
};

export type Prompt = {
  text: string;
  attachments?: Attachment[];
};

export type HistoryState = {
  historyIndex: number;
  currentText: string;
  messageHistory: Prompt[];
  filteredHistory: Prompt[];
  searchQuery: string;
  totalHistoryCount: number;
  hasMoreHistory: boolean;
  isLoadingMore: boolean;
};
