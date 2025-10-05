import { useStore } from "@nanostores/react";
import { useEffect, useRef } from "react";
import {
  $gitStatus,
  $statusInfo,
  $timerState,
  gitActions,
  timerActions,
} from "../store/chat-store.js";

const TIMER_UPDATE_INTERVAL_MS = 1000;

export const useUiState = (isLoading: boolean, isBashExecuting: boolean) => {
  const timerState = useStore($timerState);
  const gitStatus = useStore($gitStatus);
  const statusInfo = useStore($statusInfo);

  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    gitActions.initializeStatusInfo();
  }, []);

  useEffect(() => {
    const isActive = isLoading || isBashExecuting;

    if (isActive) {
      if (!timerState.isActive) {
        timerActions.startTimer();
      }

      timerIntervalRef.current = setInterval(() => {
        timerActions.incrementTimer();
      }, TIMER_UPDATE_INTERVAL_MS);
    } else {
      timerActions.stopTimer();

      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = null;
      }
    }

    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    };
  }, [isLoading, isBashExecuting, timerState.isActive]);

  return {
    statusInfo,
    timerState,
    gitStatus,
  };
};
