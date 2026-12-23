# opencode-memories

> **Session memory plugin for [OpenCode](https://github.com/opencode-ai)** — named sessions, an append-only message archive, and a guarded SELECT-only SQL surface, for multi-tasking with AI agents.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![OpenCode](https://img.shields.io/badge/OpenCode-plugin-blue)](https://github.com/opencode-ai)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)

---

## Overview

opencode-memories gives AI agents **permanent context** across sessions. The runtime does three things: it binds each tab to a **named session**, it **archives user and assistant text messages** into an append-only SQLite log, and it exposes a **guarded, SELECT-only SQL** surface over that log.

The runtime is storage and archiving. The **agent** is the single writer of memory content — it reads the injected memory rules and maintains its own `MEMORY_*.md` file.

Questions about the design and the trade-offs behind it — why there is no auto-attach, why FTS5 rather than semantic search, where the database lives — are answered in [FAQ.md](FAQ.md).

### 🧠 1. Session Bindings — *named memory per task*
Each task gets its **own named session**. Work on feature A in one tab, bug B in another — each with its own named session, its own `MEMORY_*.md`, and its own rows in the one shared project database, where rows are partitioned by session name rather than kept in a physically separate archive. A `bindings` table ties the tab to the session name, so that mapping is restored after a reload instead of being lost. There is no auto-attach: when a tab is unbound, the plugin asks you to name it.

### 💾 2. Append-Only Archive — *source of truth*
**Every user and assistant text message stored as-is** in SQLite with full-text search (FTS5). Never compressed, never summarized, never rewritten in place. Only `text` parts are archived — tool calls, tool output, reasoning, attachments, and images are not — and a message that carries no text is skipped. Used for:
- **Recall** — search anything by keyword, even months later
- **History** — the archive is a growing log, so it stays auditable
- **Durability** — write-to-tmp + `rename`, and a corrupt database is renamed aside instead of crashing

### 📂 3. Guarded SELECT-only SQL — *read the archive safely*
The SQL surface is deliberately narrow: `SELECT` and `WITH` only, with an attribution guard. Every result is annotated so you can tell which rows are provably the querying session's own and which are foreign.

> **🔗 Cross-session access** — read isolation is deliberately removed. `@memories sql` spans every session in the shared database, so a `bug-fix-login` session can read the `auth-refactor` session's history without switching tabs. What is enforced is **attribution, not isolation**: an aggregate without `GROUP BY session_name`, or a JOIN that does not surface `session_name` on both sides, is rejected. For a single-source query the runtime auto-injects `session_name` into the select list.

---

## Why opencode-memories?

| Problem | Solution |
|---------|----------|
| Agent forgets context after session ends | **On-disk memory** — archive and `MEMORY_*.md` outlive the tab; a new tab re-attaches them by session name, independent of OpenCode's own resume |
| Session compaction kills history | **Your call, not the plugin's** — v2.0.0 registers no compaction hooks at all. Before you compact, say "save now" and the archive is flushed first |
| Can't find that one decision from weeks ago | **Atomic archive** — every user and assistant text message in SQLite with FTS5 search |
| Context rot in long sessions | **Agent-owned memory file** — the agent appends to `MEMORY_*.md` per the memory rules; the runtime never overwrites, renames, or deletes it |
| Plugin crashes lose data | **Atomic persist** — write-to-tmp + rename, main DB never corrupted |
| One session pollutes another | **Separate memory file per session** — `MEMORIES/MEMORY_<name>.md` is one file per session, and the archive is shared, not isolated: `@memories sql` reads every session, so results are attributed rather than filtered |
| Need info from another session? | **Cross-session access** — read any session's memory without leaving the current one |

---

## Table of Contents

- [Overview & Architecture](#overview) — how the memory model works
- [Why opencode-memories?](#why-opencode-memories) — key differentiators at a glance
- [Installation](#installation) — setup guide
- [Quick Start](#quick-start) — first session in 30 seconds
- [Commands](#commands) — full command reference
- [FAQ](FAQ.md) — objections, trade-offs, and how the runtime answers them
- [How It Works](#how-it-works) — technical architecture
- [Flags](#flags) — compile-time switches, and the two `config.json` keys that do nothing
- [Protocols](#protocols) — RULES, MEMORY-FILE, SESSION-SELECT, SESSION-START, AUTO-SAVE
- [Security](#security) — data safety
- [License](#license)

---

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/kuznecov-anatoliy/opencode-memories.git
   cd opencode-memories
   npm install
   ```

2. Add the plugin to your OpenCode config (`opencode.json`):
   ```json
   {
     "plugins": [
       "./path/to/opencode-memories/src/memories.ts"
     ]
   }
   ```

3. Restart OpenCode. The plugin will register automatically.

---

## Quick Start

Start a new session. If the tab is unbound, the plugin injects a session-selection instruction and the **agent** asks you to choose:

```
💾 MEMORIES — Session Selection

📎 Attach — select an existing session
🆕 Create — create a new session
⏭ Skip — continue without a session
```

Use commands via `@memories`:

```
@memories state                 — show the bound session, its message count, and the runtime counters
@memories new bug-42-fix        — create a named session and its MEMORY_*.md template
@memories attach auth-refactor  — bind this tab to an existing session
@memories sql "SELECT ..."      — query the archive (SELECT-only)
```

---

## Commands

There are exactly nine commands.

| Command | Description |
|---------|-------------|
| `@memories state` | Show the bound session name, its message count, the version, and the runtime counters |
| `@memories sql <query>` | Run a SELECT-only query against the archive, with the attribution guard |
| `@memories attach <name>` | Bind this tab to an existing session |
| `@memories switch <name>` | Save the current session, then move this tab to another one |
| `@memories detach` | Save the current session, then unbind this tab |
| `@memories new <name>` | Create a named session and, only if absent, its exclusive `MEMORY_*.md` template |
| `@memories delete <name>` | Delete the session's rows from the database (`sessions`, `bindings`, `messages`), and write a `.delete-dump-<name>-<timestamp>.json` snapshot of those pre-deletion rows into `MEMORIES/session-memory/`; the `MEMORY_<name>.md` file is left untouched and must be deleted manually if you want it gone |
| `@memories rename <name>` | Save the current session, then rename it |
| `@memories cleanup` | Remove bindings whose session no longer exists |

### Removed in 2.0.0

These commands no longer exist. The `decisions` and `problems` tables are no longer created or written to, and no command reaches them any more — but rows in those tables from a 1.1.0 database **survive the migration untouched**. They are simply no longer maintained.

- **`add-decision`** — no longer exists. Use the memory file: the agent writes the decision, with its reason, into the session's `MEMORY_*.md`.
- **`resolve-decision`** — no longer exists. Superseding is a note in `MEMORY_*.md`, not a status change on a table row.
- **`add-problem`** — no longer exists. Use the memory file: the agent records open problems and their status in `MEMORY_*.md`.
- **`close-problem`** — no longer exists. Same as above — a problem is closed in `MEMORY_*.md`, not in a table.
- **`search`** — no longer exists. There is no separate search command; use `@memories sql` against the FTS5 index instead.
- **`list`** — no longer exists. Already non-functional in 1.1.0; list sessions with `@memories sql "SELECT name FROM sessions"`.
- **`stats`** — no longer exists. Already non-functional in 1.1.0; get counts from `@memories state` or with an aggregate `@memories sql` query.
- **`sessions`** — no longer exists. Already non-functional in 1.1.0; query the `sessions` table with `@memories sql`.
- **`tables`** — no longer exists. Already non-functional in 1.1.0; query `sqlite_master` with `@memories sql` if you need the schema.

There is no structured decision capture of any kind in this release. The **agent** decides what to remember and writes it into the memory file; the **plugin** archives user and assistant text independently, with no agent and no user involved.

---

## How It Works

The plugin registers six hooks on OpenCode's experimental plugin API — and no compaction hook:

- **`chat.message`** — appends user and assistant text to the archive
- **`event`** — `session.created` marks a tab as unbound and needing selection, `session.idle` flushes the archive
- **`experimental.chat.system.transform`** — injects the memory rules, then `[MEMORY-FILE]` if the tab is bound, then `[SESSION-SELECT]` if it is not
- **`experimental.chat.messages.transform`** — injects a `[SESSION-START]` message at the head of an unbound tab's message list
- **`tool`** — registers the nine `@memories` commands
- **`dispose`** — saves every bound session, flushes to disk, and closes the database

Data is stored in:
- **SQLite** (`<project>/MEMORIES/session-memory/opencode-memories.db`) — the append-only archive with FTS5, session names, and tab bindings. The file name is overridable via `dbFile` in `MEMORIES/session-memory/config.json`.
- **MEMORY files** (`MEMORIES/MEMORY_<name>.md`) — human-readable memory files written by the agent. The runtime creates a template on `new` only when the file is absent, and never overwrites, renames, or deletes an existing one.

---

## Flags

Two compile-time switches gate the runtime. Both are hard-coded constants, **not** settings: `config.json` cannot change either one, and after editing one you must fully restart OpenCode.

| Flag | Declared at | Default | Effect |
|------|-------------|---------|--------|
| `ALLOW_ANY_SQL` | `src/memories.ts:8` | `false` | `false` = `@memories sql` accepts `SELECT` and `WITH` only. `true` = the lexical guard is skipped and any statement is accepted — the SELECT-only guarantee the attribution model rests on is gone. |
| `ALLOW_DIAG_FILE` | `src/memories.ts:10` | `true` | `true` = diagnostic lines are appended to `~/.config/opencode/memories-diag.log` (rotated at 8 MB, three rotated files kept). `false` = diagnostic file logging is off entirely. |

To enable writes, set `ALLOW_ANY_SQL = true` in the source and restart — there is no config-only route. To stop writing a diagnostic log, set `ALLOW_DIAG_FILE = false` and restart.

**Two `config.json` keys, and what they actually do:**

- **`enableLogs`** (default `false`) — mirrors the diagnostic line to the console in addition to the log file. It only has an effect while `ALLOW_DIAG_FILE` is `true`.
- **`verbose`** — accepted in `config.json` for backward compatibility but ignored: the runtime no longer reads it (the `diagVerboseLog` helper was removed).

---

## Protocols

### RULES + MEMORY-FILE + SESSION-SELECT
`system.transform` rebuilds the system prompt in a fixed order: the memory rules, then `[MEMORY-FILE]` naming the `MEMORY_*.md` this tab is bound to (omitted when unbound), then `[SESSION-SELECT]` listing the existing sessions and the `attach` / `new` commands. The transform **replaces** the previous system prompt rather than appending, and the plugin tracks the block it owns so it re-injects instead of stacking a second copy — the rules are paid for once per session, not once per message.

### SESSION-START
`messages.transform` injects a `[SESSION-START]` message at the head of an unbound tab's message list. It is the fallback for the case where `system.transform` could not deliver `[SESSION-SELECT]` — for example, on a first call with no session ID. The agent then asks you to attach, create, or skip. The plugin never invents a name for you, and there is no auto-attach and no timeout.

### AUTO-SAVE
Two separate things, easy to confuse. The **runtime** archives each user and assistant text message and again on `session.idle`, with no agent and no user involved. The **agent** is instructed by the memory rules to *propose* a memory-file save at milestones — bug fixed, architecture decision, change rollout, skeptical review, task closed — and to write only after you confirm.

### Compaction
There is no compaction protocol. This release registers no compaction listener and no "you must save" gate. Compaction destroys older messages, so before a **manually triggered** compaction, tell the agent to save immediately and the archive is flushed first. The guarantee is behavioural, not mechanical.

---

## Security

See [SECURITY.md](SECURITY.md) for reporting vulnerabilities.

**Note:** Memory files and the database may contain sensitive information from AI sessions. The plugin does not write a `.gitignore` for you — add `MEMORIES/` and `*.db` to your own project's `.gitignore` yourself.

---

## License

[MIT](LICENSE)
