# gemini-tui

A lightweight, non-agentic interactive terminal chat interface (TUI) for the Google Gemini API.

Designed specifically for Arch Linux running inside a Zellij pane in Kitty, focusing on near-zero overhead, fast startup, responsive token streaming, and intelligent memory management.

## Features

- **Append-Only / Zellij-Native**: Avoids alternate screen mode (`smcup`/`rmcup`). Content scrolls into your terminal / Zellij scrollback buffer naturally.
- **GNU Readline Navigation**: Standard `Ctrl+A`, `Ctrl+E`, `Ctrl+B`, `Ctrl+F`, `Alt+B`, `Alt+F`, `Ctrl+U`, `Ctrl+K`, `Ctrl+W` shortcuts with editable cursor.
- **Slash Command Autocomplete**: Type `/` to open an interactive command popup with description and `Tab` completion.
- **Instant Abort via ESC**: Press `Escape` during network calls or token streaming to immediately cancel requests.
- **Dynamic Token-Driven Memory Sliding**: Configurable token thresholds (`maxActiveTokens` / `targetActiveTokens`). Compresses the minimum oldest rounds into factual bullets using `gemini-3.5-flash-lite` without amnesia.
- **Quota & Demand Failover Interceptor**: Catches HTTP 429 (Rate Limits) and HTTP 503 (High Demand) spikes and offers one-keystroke retry on the lite model without losing your prompt.
- **Live Utilization Tracker**: Monitors cumulative session token usage and request counts directly from Google's `usageMetadata`.
- **Wayland Clipboard Integration**: `/copy` and `/yank` automatically extract assistant code blocks or responses directly to `wl-copy` non-blockingly.

## Quick Start

### 1. Installation

Clone and install dependencies:
```bash
git clone https://github.com/yourusername/gemini-tui.git
cd gemini-tui
npm install
```

### 2. Configure API Key

Copy the `.env.example` file to `.env`:
```bash
cp .env.example .env
```
And set your API key from [Google AI Studio](https://aistudio.google.com/apikey):
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

*(You can also place configuration in `~/.config/gemini-tui/config.json`)*.

### 3. Run

```bash
# Run directly with tsx:
npm start

# Or build and run compiled JavaScript:
npm run build
node dist/index.js
```

## Available Slash Commands

| Command | Description |
| :--- | :--- |
| `/model [lite\|flash\|pro\|<id>]` | Dynamically switch the generation model tier |
| `/compress` | Manually trigger a background summarization pass |
| `/summary` | View active running semantic memory bullets |
| `/tokens` | Inspect token breakdown across instructions, summary, and window |
| `/copy` or `/yank` | Pipe the most recent assistant code block or response to `wl-copy` |
| `/new` or `/clear` | Archive current session and start a clean slate |
| `/exit` | Archive session to `~/.local/share/gemini-tui/sessions/` and exit |
| `/help` | List available commands |

## License

MIT
