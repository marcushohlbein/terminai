import { Box, useApp } from "ink";
import React from "react";
import { ErrorBoundary } from "./components/error-boundary.js";
import Info from "./components/info.js";
import InputPrompt from "./components/input/input-prompt.js";
import MessageList from "./components/message-list.js";
import { useChat } from "./hooks/use-chat.js";
import { inputActions } from "./store/input-store.js";

const AppContent: React.FC = () => {
  const {
    isTyping,
    isBashExecuting,
    bashMode,
    sendMessage,
    executeBashCommand,
    setBashMode,
    toggleBashMode,
    stopCommand,
    stopMessageResponse,
    pendingPermission,
    onPermissionChoice,
    onCancelPermission,
  } = useChat();
  const { exit } = useApp();

  const handleClearScreen = React.useCallback(() => {
    exit();
  }, [exit]);

  React.useEffect(() => {
    inputActions.updateConfig({
      bashMode,
      isBashExecuting,
      isTyping,
      pendingPermission,
    });
  }, [bashMode, isBashExecuting, isTyping, pendingPermission]);

  React.useEffect(() => {
    inputActions.updateHandlers({
      onSubmit: sendMessage,
      onBashCommand: executeBashCommand,
      onBashModeChange: setBashMode,
      onBashModeToggle: toggleBashMode,
      onCancelPermission,
      onClearScreen: handleClearScreen,
      onPermissionChoice,
      onStopCommand: stopCommand,
      onStopMessageResponse: stopMessageResponse,
    });
  }, [
    sendMessage,
    executeBashCommand,
    setBashMode,
    toggleBashMode,
    onCancelPermission,
    handleClearScreen,
    onPermissionChoice,
    stopCommand,
    stopMessageResponse,
  ]);

  return (
    <Box flexDirection="column" height="100%" padding={1} width="100%">
      <Info />
      <MessageList isTyping={isTyping} />
      <InputPrompt />
    </Box>
  );
};

const App: React.FC = () => (
  <ErrorBoundary>
    <AppContent />
  </ErrorBoundary>
);

export default App;
