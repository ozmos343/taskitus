# Project Specification: gemini-tui

## 1. Overview & Objective
`gemini-tui` is a lightweight, non-agentic interactive terminal chat interface (TUI) for the Gemini API.

* **Primary Purpose**: Bypass Chromium/Brave memory and CPU overhead while providing a fluid, continuous conversation REPL on resource-constrained hardware.
* **Target Environment**: Arch Linux running inside a Zellij pane within Kitty.
* **Scrollback Model**: Append-only streaming REPL. All viewport paging, history persistence, text selection, and search are delegated to Zellij's native scrollback buffer. The application strictly forbids alternate screen mode (`smcup`/`rmcup`).
* **Tech Stack**:
  * Language: TypeScript
  * Runtime: Bun (primary target for low memory footprint and sub-millisecond cold start) or Node.js (>= 20)
  * TUI Framework: Ink (React-based terminal rendering)
  * API SDK: `@google/genai` (Google Gen AI SDK)
  * Clipboard: Non-blocking shell invocation of `wl-copy` (Wayland)

---

## 2. Model Tier Topology & Quota Management

### Configured Endpoints
* **Primary / Workhorse**: `gemini-3.8-flash`
* **Deep Reasoning / Pro Tier**: `gemini-3.1-pro`
* **Quota Saver / Fallback Tier**: `gemini-3.5-flash-lite`

### 429 Rate Limit Interceptor Logic
When an API call returns an HTTP 429 status code (`RESOURCE_EXHAUSTED` or daily/burst rate limit exceeded):
1. **Catch & Hold**: Intercept the exception immediately without terminating the process or printing unhandled stack traces.
2. **Modal Prompt**: Suspend standard input and present an interactive inline prompt:
   ```text
   [rate limit reached on <current_model>]
   switch session to gemini-3.5-flash-lite and retry prompt? [Y/n]:
   ```
3. **Execution Branches**:
   * **Confirmed (`y`, `Y`, or `Enter`)**:
     * Mutate the active session model pointer to `gemini-3.5-flash-lite`.
     * Update the model tag in the status bar.
     * Automatically re-dispatch the exact prompt that triggered the error without requiring manual user re-entry.
   * **Rejected (`n` or `N`)**:
     * Print an analytical warning to standard output.
     * Retain the active model configuration unchanged and return cursor focus to the standard prompt input.

---

## 3. Context & Memory Management (Hybrid Sliding Window)

To sustain extended conversational sessions without exhausting daily free token allowances or inducing amnesia regarding technical constraints, the client employs a three-tier memory model:

1. **System Instruction**: Immutable persona, formatting rules, and global instructions loaded from configuration.
2. **Running Summary**: Distilled, bulleted semantic memory representing conversations older than the active window.
3. **Active Window**: Array of the latest $N$ raw message turns (`user` and `model` exchanges). Default capacity: 8 turns (4 complete rounds).

### Compaction Protocol
* **Trigger Condition**: Evaluated when `active_window.length > maxActiveTurns` (default: 8) or when the user issues the `/compress` command.
* **Compression Pipeline**:
  1. Slice the oldest 4 message turns from the active window.
  2. Dispatch the sliced turns asynchronously to `gemini-3.5-flash-lite` with the system directive:
     > *"Condense these conversation exchanges into dense, factual bullet points. Preserve all explicit constraints, technical decisions, file paths, and code snippets verbatim. Return only bullets."*
  3. Append the resulting summary bullets to the persistent `running_summary` buffer.
  4. Evict the processed turns from the in-memory active window. (All raw turns remain preserved on disk in the session archive).
* **Payload Construction**:
  * Every outgoing API request constructs its content array by prepending the running summary block (if populated) as an initial context turn, followed by the active verbatim window.

---

## 4. UI Layout & Component Architecture

Because Zellij manages scrolling, the Ink application anchors directly to the bottom of standard `stdout`.

### Component Roles
* **`HistoryEmitter` / Flush Mechanism**:
  * Upon completion of an assistant response stream, the completed Markdown block is parsed and flushed directly to standard output.
  * Once printed, the response detaches from Ink's active render tree, allowing it to roll naturally into Zellij's terminal scrollback buffer.
* **`StreamView`**:
  * Anchored display area active only while tokens are actively streaming from the API.
  * Renders live Markdown increments with syntax-highlighted code blocks.
  * Zero terminal tearing or ANSI cursor drift during high-speed token delivery.
* **`StatusBar`**:
  * Minimalist single-line metadata bar styled with muted colors.
  * Displays: active model ID, current turn count, token/compression indicator, and active session timestamp ID.
* **`Prompt429`**:
  * Transient confirmation widget mounted exclusively when an API quota error occurs.
  * Captures single-key input (`y`, `n`, `Enter`, `Escape`) to route fallback execution.
* **`InputPrompt`**:
  * Text area accepting single or multi-line user input.
  * Submissions triggered on `Enter`; multi-line carriage returns inserted via `Shift+Enter` or `Alt+Enter`.
  * Maintains an in-memory input history navigable via `Up` and `Down` arrow keys.

---

## 5. Slash Commands & Utilities

Commands prefixed with `/` are intercepted client-side before dispatching any API requests:

* `/model [lite | flash | pro | <model_id>]`: Dynamically changes the active generation model for subsequent turns.
* `/compress`: Manually forces an immediate background summarization pass over older turns.
* `/summary`: Prints the active `running_summary` block to standard output for user inspection.
* `/tokens`: Displays estimated token distribution across system instructions, summary block, and active turns.
* `/copy` or `/yank`: Extracts the most recent assistant code block (or complete text response) and pipes it to the system clipboard via non-blocking `wl-copy`.
* `/new` or `/clear`: Writes the active session record to disk, clears context buffers, and instantiates a clean conversation state.
* `/exit`: Archives current session data and cleanly terminates the process.

---

## 6. Storage & Configuration Architecture

### Directory Standards
* **Configuration File**: `~/.config/gemini-tui/config.json`
* **Session Archives**: `~/.local/share/gemini-tui/sessions/<session-timestamp>.json`

### Configuration Schema (`config.json`)
* `apiKey`: String. Gemini API key (defaults to reading `process.env.GEMINI_API_KEY` if empty).
* `defaultModel`: String. Default model to instantiate on boot (default: `gemini-3.8-flash`).
* `fallbackModel`: String. Model tier selected during quota failover (default: `gemini-3.5-flash-lite`).
* `maxActiveTurns`: Number. Maximum raw turn count before triggering recursive compression (default: `8`).
* `systemInstruction`: String. Optional global system instruction applied to all chats.

### Session Archive Schema
Each archived JSON session record contains:
* `id`: Unique ISO-based timestamp identifier.
* `createdAt`: ISO datetime string.
* `model`: Model identifier active at session conclusion.
* `runningSummary`: The final consolidated semantic bullet summary.
* `messages`: Sequential array containing all raw turns (`role`, `text`, and `timestamp`) regardless of in-memory compression status.

---

## 7. File Structure & Module Decomposition

```text
gemini-tui/
├── package.json
├── tsconfig.json
└── src/
    ├── index.tsx          # CLI entry point, signal handlers, Ink render loop
    ├── config.ts          # Filesystem config loader and environment resolution
    ├── client.ts          # @google/genai wrapper, streaming generator, 429 interceptor
    ├── context.ts         # Sliding window state, recursive summarizer, payload builder
    ├── storage.ts         # Session serialization and archive loader
    ├── clipboard.ts       # Wayland wl-copy child process wrapper
    └── ui/
        ├── App.tsx        # Top-level state coordinator and lifecycle manager
        ├── InputPrompt.tsx# Command parser and multi-line text input
        ├── StatusBar.tsx  # Dynamic metadata status line
        ├── StreamView.tsx # Live streaming token renderer
        └── Prompt429.tsx  # Interactive rate-limit fallback modal
```

---

## 8. Verification & Acceptance Criteria
1. **Zellij Integration**: Ensure no screen-clearing sequences (`\x1b[?1049h`) are emitted. Exited streams must remain searchable and scrollable using Zellij's scroll mode.
2. **Quota Interception**: A simulated 429 response must pause execution, display the interactive prompt, and re-issue the prompt against `gemini-3.5-flash-lite` without data loss.
3. **Context Sliding**: When conversations surpass 8 turns, older messages must compress into bullet summaries and reduce outgoing context size without user-facing latency.
4. **Clipboard Handshake**: Running `/copy` must write directly to the Wayland clipboard via `wl-copy` without freezing the event loop.