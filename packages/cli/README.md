# TerminAI CLI

> Interactive terminal-based AI assistant with bash integration

The TerminAI CLI is a powerful terminal application that combines conversational AI with seamless bash command execution. Built with Ink (React for terminals) and Bun, it provides a modern, interactive interface for AI-assisted terminal workflows.

## ✨ Features

### 🎯 Core Features
- **AI Chat Interface** - Natural language conversations with AI directly in your terminal
- **Bash Mode** - Execute shell commands with AI assistance and suggestions
- **Permission System** - Granular control over command execution with interactive prompts
- **Command History** - Navigate through previous commands and messages
- **Real-time Output** - Stream command output with configurable line limits
- **Error Handling** - Robust error boundaries and graceful error recovery

### 🎨 UI Features
- **Beautiful Terminal UI** - Built with Ink for a React-like experience
- **Loading Indicators** - Visual feedback for AI responses and command execution
- **Syntax Highlighting** - Markdown rendering for AI responses
- **Responsive Layout** - Adapts to terminal size

### 🛡️ Safety Features
- **Permission Prompts** - Approve or deny commands before execution
- **Command Validation** - Inspect commands before they run
- **Output Truncation** - Configurable limits to prevent terminal overflow
- **Cancellation** - Stop running commands or AI responses anytime

## 📦 Installation

### Global Installation (Coming Soon)
```bash
# Install globally via npm
npm install -g terminai

# Or with bun
bun add -g terminai

# Run
terminai
```

### Development Installation
```bash
# Clone the repository
git clone https://github.com/marcushohlbein/terminai.git
cd terminai/packages/cli

# Install dependencies
bun install

# Run the CLI
bun run dev
```

## 🚀 Usage

### Starting the CLI
```bash
# Development mode
bun run dev

# Production mode
bun run start
```

### Chat Mode
In chat mode (default), simply type your questions or requests:

```
You: What files are in my current directory?
AI: I can help you list the files...
```

### Bash Mode
Toggle bash mode to execute shell commands:

```
$ ls -la
[Permission prompt appears]
> Allow execution? (y/n)
```

### Keyboard Shortcuts
- `Enter` - Send message or execute command
- `Ctrl+C` - Exit the application
- `Ctrl+D` - Toggle bash mode
- `Ctrl+L` - Clear screen and exit
- `Up/Down` - Navigate command history
- `Ctrl+U` - Clear current input
- `Esc` - Cancel pending operations

## ⚙️ Configuration

### Environment Variables

```bash
# Maximum number of output lines to display (default: 5, min: 5, max: 500)
MAX_OUTPUT_LINES=10 bun run dev
```

### Configuration File
The CLI stores user preferences and history in:
- macOS/Linux: `~/.config/terminai/`
- Windows: `%APPDATA%/terminai/`

## 🏗️ Architecture

### Component Structure
```
src/
├── components/
│   ├── bash/              # Bash-related components
│   │   ├── bash-message.tsx
│   │   ├── bash-output.tsx
│   │   └── ...
│   ├── input/             # Input components
│   │   ├── input-prompt.tsx
│   │   ├── input-content.tsx
│   │   └── ...
│   ├── message-list.tsx   # Chat message list
│   ├── permission-prompt.tsx
│   └── error-boundary.tsx
├── hooks/                 # Custom React hooks
│   ├── use-chat.ts        # Chat logic
│   ├── use-bash.ts        # Bash execution
│   ├── use-input.ts       # Input handling
│   └── use-permission.ts  # Permission system
├── store/                 # Nanostores state
│   ├── chat-store.ts      # Chat state
│   └── input-store.ts     # Input state
├── types/                 # TypeScript types
│   ├── messages.ts
│   ├── permissions.ts
│   └── bash.ts
├── utils/                 # Utility functions
│   ├── bash/              # Bash utilities
│   ├── text-buffer/       # Text editing
│   ├── permissions.ts
│   └── ...
├── app.tsx               # Main app component
└── index.tsx             # Entry point
```

### State Management
The CLI uses [nanostores](https://github.com/nanostores/nanostores) for lightweight, reactive state management:

- **chat-store.ts** - Manages chat messages, AI responses, and bash execution
- **input-store.ts** - Handles user input, history, and input modes

### Key Hooks
- `useChat()` - Main chat logic and message handling
- `useBash()` - Bash command execution and output streaming
- `useInput()` - Input handling and keyboard shortcuts
- `usePermission()` - Permission prompts and validation

## 🧪 Testing

The CLI has comprehensive test coverage using Bun's built-in test runner:

```bash
# Run all tests
bun test

# Run tests in watch mode
bun test --watch

# Generate coverage report
bun test --coverage
```

### Test Files
- Component tests: `*.test.tsx`
- Hook tests: `*.test.ts`
- Utility tests: `*.test.ts`

## 🛠️ Development

### Prerequisites
- Bun 1.2 or higher
- TypeScript 5.0+

### Development Scripts
```bash
# Start in development mode
bun run dev

# Run tests
bun run test

# Run tests in watch mode
bun run test:watch

# Generate coverage report
bun run test:coverage

# Build for production
bun run build

# Run production build
bun run start
```

### Adding New Features

1. **New Components** - Add to `src/components/`
2. **New Hooks** - Add to `src/hooks/`
3. **State Management** - Extend stores in `src/store/`
4. **Utilities** - Add to `src/utils/`

### Code Style
The project uses Biome and Ultracite for linting and formatting:

```bash
# Check code quality (from repo root)
bun run check
```

## 🤝 Contributing

We welcome contributions! Please:

1. Fork the repository
2. Create a feature branch
3. Write tests for new features
4. Ensure all tests pass
5. Follow the code style guidelines
6. Submit a pull request

See [CONTRIBUTING.md](../../CONTRIBUTING.md) for detailed guidelines.

## 📝 API Reference

### Chat Store API
```typescript
import { chatStore, chatActions } from './store/chat-store';

// Add a message
chatActions.addMessage({ role: 'user', content: 'Hello' });

// Execute bash command
chatActions.executeBashCommand('ls -la');

// Get messages
const messages = chatStore.get().messages;
```

### Input Store API
```typescript
import { inputStore, inputActions } from './store/input-store';

// Update input value
inputActions.updateValue('new input');

// Clear input
inputActions.clear();

// Navigate history
inputActions.navigateHistory('up');
```

## 🐛 Troubleshooting

### CLI won't start
- Ensure Bun 1.2+ is installed: `bun --version`
- Clear node_modules and reinstall: `rm -rf node_modules && bun install`

### Commands not executing
- Check permissions in the permission prompt
- Verify bash is available: `which bash`

### Output truncated
- Increase MAX_OUTPUT_LINES environment variable
- Default is 5 lines, max is 500

## 📚 Resources

- [Ink Documentation](https://github.com/vadimdemedes/ink)
- [Bun Documentation](https://bun.sh/docs)
- [Nanostores Documentation](https://github.com/nanostores/nanostores)

## 📄 License

MIT License - see [LICENSE](../../LICENSE) for details.

## 👤 Author

**Marcus Hohlbein**
- GitHub: [@marcushohlbein](https://github.com/marcushohlbein)
