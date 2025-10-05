import { useStore } from "@nanostores/react";
import chalk from "chalk";
import { Text } from "ink";
import { $isInputBlocked, $uiState } from "@/store/chat-store.js";
import { sliceCodePoints } from "@/utils/text-utils.js";

type InputHandler = {
  isEmpty: boolean;
  beforeCursor: string;
  cursorChar: string;
  afterCursor: string;
};

type InputContentProps = {
  inputHandler: InputHandler;
  focus: boolean;
};

function InputContent({ inputHandler, focus }: InputContentProps) {
  const isInputBlocked = useStore($isInputBlocked);
  const uiState = useStore($uiState);
  const shouldShowCursor = focus && !isInputBlocked;

  const placeholderText = uiState.placeholderText;

  if (inputHandler.isEmpty && placeholderText) {
    if (shouldShowCursor) {
      return (
        <Text>
          <Text>{chalk.inverse(" ")}</Text>
          <Text dimColor>{placeholderText}</Text>
        </Text>
      );
    }

    return <Text dimColor> {placeholderText}</Text>;
  }

  return (
    <Text>
      <Text>{inputHandler.beforeCursor}</Text>
      {shouldShowCursor && (
        <Text>{chalk.inverse(inputHandler.cursorChar)}</Text>
      )}
      <Text>{sliceCodePoints(inputHandler.afterCursor, 1)}</Text>
    </Text>
  );
}

export default InputContent;
