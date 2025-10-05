import { useStore } from "@nanostores/react";
import { Text } from "ink";
import { $ui } from "@/store/chat-store.js";

type InputHintModeProps = {
  bashMode: boolean;
};

function InputHintMode({ bashMode }: InputHintModeProps) {
  const autoRunEnabled = useStore($ui).autoRunEnabled;

  if (bashMode) {
    return (
      <>
        <Text color="yellow">bash mode</Text>
        <Text dimColor>(esc to disable)</Text>
      </>
    );
  }

  if (autoRunEnabled) {
    return (
      <>
        <Text color="green">▶ auto-run enabled</Text>
        <Text dimColor>(shift+tab to disable)</Text>
      </>
    );
  }

  return null;
}

export default InputHintMode;
