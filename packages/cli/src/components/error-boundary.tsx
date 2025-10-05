import { Box, Text } from "ink";
import type { ReactNode } from "react";
import { Suspense, useCallback } from "react";
import { ErrorBoundary as ReactErrorBoundary } from "react-error-boundary";
import { logger } from "../utils/logger.js";

type ErrorBoundaryProps = {
  children: ReactNode;
  fallback?: (error: Error, reset: () => void) => ReactNode;
  onError?: (error: Error) => void;
  resetErrorBoundary?: () => void;
  useHook?: boolean;
  suspense?: boolean;
};

type ErrorFallbackProps = {
  error: Error;
  resetErrorBoundary?: () => void;
};

function ErrorFallback({ error }: ErrorFallbackProps) {
  return (
    <Box flexDirection="column" padding={1}>
      <Text color="red">{`ERROR ${error.message}`}</Text>
      {error.stack && <Text>{error.stack}</Text>}
    </Box>
  );
}

export function ErrorBoundary({
  children,
  fallback,
  onError,
  suspense = false,
}: ErrorBoundaryProps) {
  const handleError = useCallback(
    (error: Error) => {
      logger.error(`ErrorBoundary caught an error: ${error.message}`);
      onError?.(error);
    },
    [onError]
  );

  const fallbackComponent = useCallback(
    ({
      error,
      resetErrorBoundary,
    }: {
      error: Error;
      resetErrorBoundary: () => void;
    }) => {
      if (fallback) {
        return fallback(error, resetErrorBoundary);
      }
      return (
        <ErrorFallback error={error} resetErrorBoundary={resetErrorBoundary} />
      );
    },
    [fallback]
  );

  const wrappedChildren = suspense ? (
    <Suspense fallback={<Text>Loading...</Text>}>{children}</Suspense>
  ) : (
    children
  );

  return (
    <ReactErrorBoundary
      FallbackComponent={fallbackComponent}
      onError={handleError}
    >
      {wrappedChildren}
    </ReactErrorBoundary>
  );
}

export function ErrorBoundaryWrapper({
  children,
  fallback,
  onError,
}: ErrorBoundaryProps) {
  return (
    <ErrorBoundary fallback={fallback} onError={onError}>
      {children}
    </ErrorBoundary>
  );
}

export function SuspenseErrorBoundary({
  children,
  fallback,
  onError,
}: ErrorBoundaryProps) {
  return (
    <ErrorBoundary fallback={fallback} onError={onError} suspense={true}>
      {children}
    </ErrorBoundary>
  );
}
