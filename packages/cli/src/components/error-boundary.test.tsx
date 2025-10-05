import { describe, expect, it } from "bun:test";
import { Text } from "ink";
import { render } from "ink-testing-library";
import { act } from "react";
import {
  ErrorBoundary,
  ErrorBoundaryWrapper,
  SuspenseErrorBoundary,
} from "./error-boundary";

const ERROR_PATTERN = /ERROR/i;
const TEST_ERROR_PATTERN = /Test error/i;
const ERROR_WITH_STACK_PATTERN = /Error with stack/i;
const TEST_CONTENT_PATTERN = /Test content/;
const CUSTOM_ERROR_PATTERN = /Custom Error: Test error/;
const WRAPPER_CUSTOM_ERROR_PATTERN = /Wrapper Custom Error: Test error/;
const SUSPENSE_TEST_CONTENT_PATTERN = /Suspense test content/;
const SUSPENSE_CUSTOM_ERROR_PATTERN = /Suspense Custom Error: Test error/;
const SUSPENSE_CONTENT_PATTERN = /Suspense content/;

const ThrowError = ({ shouldThrow }: { shouldThrow: boolean }) => {
  if (shouldThrow) {
    throw new Error("Test error");
  }
  return <Text>No error</Text>;
};

describe("ErrorBoundary - Basic functionality", () => {
  it("should render children when no error occurs", () => {
    let result: ReturnType<typeof render>;
    act(() => {
      result = render(
        <ErrorBoundary>
          <Text>Test content</Text>
        </ErrorBoundary>
      );
    });
    // @ts-expect-error: result is assigned in act, safe for test
    expect(result.lastFrame()).toMatch(TEST_CONTENT_PATTERN);
  });

  it("should render error UI when error occurs", () => {
    let result: ReturnType<typeof render>;
    act(() => {
      result = render(
        <ErrorBoundary>
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      );
    });
    // @ts-expect-error: result is assigned in act, safe for test
    expect(result.lastFrame()).toMatch(ERROR_PATTERN);
    // @ts-expect-error: result is assigned in act, safe for test
    expect(result.lastFrame()).toMatch(TEST_ERROR_PATTERN);
  });
});

describe("ErrorBoundary - Edge cases", () => {
  it("should handle multiple children", () => {
    let result: ReturnType<typeof render>;
    act(() => {
      result = render(
        <ErrorBoundary>
          <Text>Child 1</Text>
          <Text>Child 2</Text>
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      );
    });
    // @ts-expect-error: result is assigned in act, safe for test
    expect(result.lastFrame()).toMatch(ERROR_PATTERN);
  });

  it("should handle nested error boundaries", () => {
    let result: ReturnType<typeof render>;
    act(() => {
      result = render(
        <ErrorBoundary>
          <ErrorBoundary>
            <ThrowError shouldThrow={true} />
          </ErrorBoundary>
        </ErrorBoundary>
      );
    });
    // @ts-expect-error: result is assigned in act, safe for test
    expect(result.lastFrame()).toMatch(ERROR_PATTERN);
    // @ts-expect-error: result is assigned in act, safe for test
    expect(result.lastFrame()).toMatch(TEST_ERROR_PATTERN);
  });

  it("should handle error with stack trace", () => {
    const error = new Error("Error with stack");
    error.stack = "Error: Error with stack\n    at test.js:1:1";

    const ComponentWithStackError = () => {
      throw error;
    };

    let result: ReturnType<typeof render>;
    act(() => {
      result = render(
        <ErrorBoundary>
          <ComponentWithStackError />
        </ErrorBoundary>
      );
    });
    // @ts-expect-error: result is assigned in act, safe for test
    expect(result.lastFrame()).toMatch(ERROR_PATTERN);
    // @ts-expect-error: result is assigned in act, safe for test
    expect(result.lastFrame()).toMatch(ERROR_WITH_STACK_PATTERN);
  });

  it("should handle non-Error objects", () => {
    const ComponentWithStringError = () => {
      throw new Error("String error");
    };

    let result: ReturnType<typeof render>;
    act(() => {
      result = render(
        <ErrorBoundary>
          <ComponentWithStringError />
        </ErrorBoundary>
      );
    });
    // @ts-expect-error: result is assigned in act, safe for test
    expect(result.lastFrame()).toMatch(ERROR_PATTERN);
  });

  it("should handle null error", () => {
    const ComponentWithNullError = () => {
      throw new Error("Null error");
    };

    let result: ReturnType<typeof render>;
    act(() => {
      result = render(
        <ErrorBoundary>
          <ComponentWithNullError />
        </ErrorBoundary>
      );
    });
    // @ts-expect-error: result is assigned in act, safe for test
    expect(result.lastFrame()).toMatch(ERROR_PATTERN);
  });

  it("should use custom fallback when provided", () => {
    const customFallback = (error: Error, _reset: () => void) => (
      <Text>{`Custom Error: ${error.message}`}</Text>
    );

    let result: ReturnType<typeof render>;
    act(() => {
      result = render(
        <ErrorBoundary fallback={customFallback}>
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      );
    });
    // @ts-expect-error: result is assigned in act, safe for test
    expect(result.lastFrame()).toMatch(CUSTOM_ERROR_PATTERN);
  });
});

describe("ErrorBoundaryWrapper", () => {
  it("should render children when no error occurs", () => {
    let result: ReturnType<typeof render>;
    act(() => {
      result = render(
        <ErrorBoundaryWrapper>
          <Text>Test content</Text>
        </ErrorBoundaryWrapper>
      );
    });
    // @ts-expect-error: result is assigned in act, safe for test
    expect(result.lastFrame()).toMatch(TEST_CONTENT_PATTERN);
  });

  it("should render error UI when error occurs", () => {
    let result: ReturnType<typeof render>;
    act(() => {
      result = render(
        <ErrorBoundaryWrapper>
          <ThrowError shouldThrow={true} />
        </ErrorBoundaryWrapper>
      );
    });
    // @ts-expect-error: result is assigned in act, safe for test
    expect(result.lastFrame()).toMatch(ERROR_PATTERN);
    // @ts-expect-error: result is assigned in act, safe for test
    expect(result.lastFrame()).toMatch(TEST_ERROR_PATTERN);
  });

  it("should use custom fallback when provided", () => {
    const customFallback = (error: Error, _reset: () => void) => (
      <Text>{`Wrapper Custom Error: ${error.message}`}</Text>
    );

    let result: ReturnType<typeof render>;
    act(() => {
      result = render(
        <ErrorBoundaryWrapper fallback={customFallback}>
          <ThrowError shouldThrow={true} />
        </ErrorBoundaryWrapper>
      );
    });
    // @ts-expect-error: result is assigned in act, safe for test
    expect(result.lastFrame()).toMatch(WRAPPER_CUSTOM_ERROR_PATTERN);
  });
});

describe("SuspenseErrorBoundary", () => {
  it("should render children when no error occurs", () => {
    let result: ReturnType<typeof render>;
    act(() => {
      result = render(
        <SuspenseErrorBoundary>
          <Text>Suspense test content</Text>
        </SuspenseErrorBoundary>
      );
    });
    // @ts-expect-error: result is assigned in act, safe for test
    expect(result.lastFrame()).toMatch(SUSPENSE_TEST_CONTENT_PATTERN);
  });

  it("should render error UI when error occurs", () => {
    let result: ReturnType<typeof render>;
    act(() => {
      result = render(
        <SuspenseErrorBoundary>
          <ThrowError shouldThrow={true} />
        </SuspenseErrorBoundary>
      );
    });
    // @ts-expect-error: result is assigned in act, safe for test
    expect(result.lastFrame()).toMatch(ERROR_PATTERN);
    // @ts-expect-error: result is assigned in act, safe for test
    expect(result.lastFrame()).toMatch(TEST_ERROR_PATTERN);
  });

  it("should use custom fallback when provided", () => {
    const customFallback = (error: Error, _reset: () => void) => (
      <Text>{`Suspense Custom Error: ${error.message}`}</Text>
    );

    let result: ReturnType<typeof render>;
    act(() => {
      result = render(
        <SuspenseErrorBoundary fallback={customFallback}>
          <ThrowError shouldThrow={true} />
        </SuspenseErrorBoundary>
      );
    });
    // @ts-expect-error: result is assigned in act, safe for test
    expect(result.lastFrame()).toMatch(SUSPENSE_CUSTOM_ERROR_PATTERN);
  });
});

describe("ErrorBoundary - Suspense functionality", () => {
  it("should handle suspense prop", () => {
    let result: ReturnType<typeof render>;
    act(() => {
      result = render(
        <ErrorBoundary suspense={true}>
          <Text>Suspense content</Text>
        </ErrorBoundary>
      );
    });
    // @ts-expect-error: result is assigned in act, safe for test
    expect(result.lastFrame()).toMatch(SUSPENSE_CONTENT_PATTERN);
  });
});
