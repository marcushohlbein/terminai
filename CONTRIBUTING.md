# Contributing to TerminAI

First off, thank you for considering contributing to TerminAI! It's people like you that make TerminAI a great tool for everyone.

## Code of Conduct

This project and everyone participating in it is governed by our [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code. Please report unacceptable behavior to the project maintainers.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check the existing issues to avoid duplicates. When you create a bug report, include as many details as possible:

- **Use a clear and descriptive title**
- **Describe the exact steps to reproduce the problem**
- **Provide specific examples** (code snippets, screenshots, etc.)
- **Describe the behavior you observed** and what you expected
- **Include your environment details**: OS, Bun version, terminal emulator

**Use the bug report template** when creating an issue.

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion:

- **Use a clear and descriptive title**
- **Provide a detailed description** of the suggested enhancement
- **Explain why this enhancement would be useful** to most users
- **List any alternatives you've considered**

**Use the feature request template** when creating an issue.

### Pull Requests

We actively welcome your pull requests! Here's the process:

1. **Fork the repo** and create your branch from `main`
2. **Make your changes** following our code style
3. **Add tests** if you've added code that should be tested
4. **Ensure all tests pass** (`bun test`)
5. **Update documentation** if needed
6. **Write a clear commit message** describing your changes
7. **Submit the pull request**

## Development Setup

### Prerequisites

- [Bun](https://bun.sh) 1.2 or higher
- Git
- A terminal emulator (iTerm2, Alacritty, Windows Terminal, etc.)

### Getting Started

1. **Clone your fork**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/terminai.git
   cd terminai
   ```

2. **Install dependencies**:
   ```bash
   bun install
   ```

3. **Run in development mode**:
   ```bash
   bun run dev
   ```

4. **Run tests**:
   ```bash
   bun test
   ```

### Project Structure

```
terminai/
├── packages/cli/          # Main CLI application
│   ├── src/
│   │   ├── components/    # Ink React components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── store/         # Nanostores state management
│   │   ├── types/         # TypeScript type definitions
│   │   ├── utils/         # Utility functions
│   │   └── app.tsx        # Main app component
│   └── package.json
├── LICENSE
├── package.json
└── README.md
```

## Coding Standards

### Code Style

We use **Biome** and **Ultracite** for code formatting and linting:

```bash
# Check and fix code style
bun run check

# Type checking
bun run check-types
```

**Code style guidelines:**
- Use TypeScript for all code
- Use functional components and hooks (no classes)
- Follow React best practices
- Use meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused

### TypeScript

- Enable strict mode
- Avoid `any` types
- Use proper type definitions
- Export types from `types/` directory

### Testing

- Write tests for new features
- Maintain test coverage
- Use descriptive test names
- Test both success and error cases

**Test naming convention:**
```typescript
import { test, expect } from "bun:test";

test("should describe what the test does", () => {
  // Arrange
  const input = "test";
  
  // Act
  const result = myFunction(input);
  
  // Assert
  expect(result).toBe("expected");
});
```

### Commit Messages

Write clear, concise commit messages:

```
feat: add support for custom themes
fix: resolve bash command parsing issue
docs: update installation instructions
test: add tests for permission system
refactor: simplify chat message rendering
chore: update dependencies
```

**Format:**
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `test:` - Adding or updating tests
- `refactor:` - Code refactoring
- `chore:` - Maintenance tasks

## Testing Guidelines

### Running Tests

```bash
# Run all tests
bun test

# Run tests in watch mode
bun test --watch

# Generate coverage report
bun test --coverage
```

### Writing Tests

1. **Test files** should be co-located with source files: `component.test.tsx`
2. **Use descriptive test names** that explain the expected behavior
3. **Test edge cases** and error conditions
4. **Mock external dependencies** when appropriate
5. **Keep tests isolated** - each test should be independent

### Test Coverage

We aim for high test coverage, especially for:
- Core functionality (chat, bash execution)
- State management (stores)
- User interactions (input handling)
- Error handling

## Documentation

When contributing, please update documentation:

- **Code comments** - Explain complex logic
- **JSDoc comments** - Document public APIs
- **README** - Update if adding features
- **Type definitions** - Keep types up to date

## What Should I Know Before Contributing?

### Architecture Overview

**State Management (Nanostores):**
- `chat-store.ts` - Chat messages and AI responses
- `input-store.ts` - User input and history

**Key Hooks:**
- `useChat()` - Chat logic and message handling
- `useBash()` - Bash command execution
- `useInput()` - Input handling and keyboard shortcuts
- `usePermission()` - Permission prompts

**Components:**
- Built with Ink (React for terminals)
- Functional components only
- Use hooks for state and side effects

### Dependencies

- **Ink** - Terminal UI framework
- **Nanostores** - State management
- **Bun** - Runtime and tooling
- **React** - Component framework
- **Chalk** - Terminal colors
- **Yargs** - CLI argument parsing

## Getting Help

- **GitHub Issues** - Bug reports and feature requests
- **Pull Request Comments** - Discussion during code review
- **README** - Check the documentation first

## Recognition

Contributors will be recognized in:
- GitHub contributors list
- Release notes (for significant contributions)

Thank you for contributing to TerminAI! 🚀

