# FAQ — opencode-memories

> Frequently asked questions about the opencode-memories runtime for OpenCode: named session bindings, the append-only archive, the agent-owned `MEMORY_*.md` file, and the guarded SQL surface.

---

## 🧱 Architecture

### "The 3-tier architecture is marketing. Tier 1 is dead code"

**Question:** The plugin never calls `generateSessionMd()`. Doesn't that mean "compressed memory" doesn't work?

**Answer:** That function no longer exists. The runtime was rewritten, and the three-tier framing no longer describes it. Here is what the current runtime actually does:

1. The plugin injects the memory rules once, through `experimental.chat.system.transform` / `experimental.chat.messages.transform`
2. The **agent** reads the rules and writes into `MEMORIES/MEMORY_<name>.md` itself
3. The plugin archives the conversation into SQLite on **every** `chat.message` and again on `session.idle`
4. The `@memories new <name>` command creates a `MEMORIES/MEMORY_<name>.md` template — exclusively, only if the file does not already exist (`O_EXCL`), and never as an overwrite, rename, or delete

The runtime is **storage and archiving**; the agent is **the single writer of memory content**. The one thing the runtime does *not* do is decide when or what to remember — that is the agent's job, per the memory rules.

### "The database tier is just SQLite"

**Question:** What makes the archive more than "just SQLite"?

**Answer:** "Just SQLite" is the starting point, not the design. The schema and the write path add the mechanics that matter:

| Component | Purpose | Why it is not free |
|-----------|---------|-------------------|
| **FTS5** (`messages_fts`) | Full-text search across the whole archive | One query spans **all** sessions |
| **Atomic write** (write-to-tmp + `rename`) | Protects the database if the process dies mid-write | Competitors use a bare `fs.writeFileSync` |
| **Auto-recovery** | Corrupt database is renamed aside, not fatal | Otherwise you get a `SQLITE_CORRUPT` crash |
| **Append-only archive** | `messages` is a growing log, never rewritten in place | History stays auditable |
| **Attribution guard** | Cross-session reads are legal, but must be attributable | See below |

### "Named sessions, bindings, and switch already exist in the OpenCode SDK"

**Question:** The SDK gives you `ctx.sessionId`. Why do you need a layer on top?

**Answer:** The SDK gives you only a **session UUID** (`ses_a1b2c3...`) and basic hooks. It does not give you:

- ❌ **Human-readable session names** — `bug-42-fix` instead of `ses_a1b2c3`
- ❌ **A binding of session to tab** — a `bindings` table, restored after reload
- ❌ **Switching (switch)** — move between named sessions without losing context
- ❌ **An append-only archive** with FTS5 across every session
- ❌ **A guarded SQL surface** — SELECT-only, with attribution

The plugin is a **memory manager**, not a UUID holder.

> **Note on cross-session reads:** v2.0.0 deliberately *allows* them — read isolation was removed on purpose, because `@memories sql` is meant to be universal. What is enforced is **attribution**, not isolation: results are annotated so you can tell which rows are provably the querying session's own and which are foreign. An aggregate without `GROUP BY session_name`, or a JOIN that does not surface `session_name` on both sides, is **rejected**. For a single-source query the runtime auto-injects `session_name` into the select list.

---

## ⚡ Performance

### "A few hundred lines of MEMORY_RULES is 40× token waste"

**Question:** Why so many rules? Competitors get by with 10–40 lines.

**Answer:** Competitors are not managing memory at this level. What is missing from a 10-line config:

- A defined structure for memory files (summary on top, chronology below)
- Naming and versioning rules (`MEMORY_*.md`, `_v2`, `_v3`)
- A rule for reading *only* the memory file you were pointed at
- A rule that the agent never invents a memory file on its own
- Data-loss guards (append via `edit`, never overwrite the whole file)

The difference is not "40× worse" — it is **present vs. absent**.

**Important OpenCode mechanic:** `system.transform` **replaces** the previous system prompt rather than appending to it, and the plugin tracks the block it owns so it re-injects instead of stacking. So the rules are effectively paid for **once per session**, not once per message. That is a one-off cost, not a multiplier.

For a power user working on a project for hours, that is negligible overhead for full control over memory.

### "FTS5 is inferior to semantic search"

**Question:** Competitors have vector search, we have FTS5. Isn't that behind?

**Answer:** FTS5 and semantic search are **different tools for different jobs**.

| Criterion | FTS5 (ours) | Semantic search (competitors) |
|----------|-----------|------------------------------|
| **Determinism** | ✅ Same result every time | ❌ The model may return something different |
| **Code / bug lookup** | ✅ Exact match — ideal | ❌ Fuzzy matching |
| **Locality** | ✅ 0 API calls | ❌ Requires an embedding API |
| **Latency** | ✅ <10ms | ❌ 200–2000ms |
| **GPU** | ✅ Not required | ❌ Requires a model |

**Roadmap:** Semantic search is P2. We would add an embedding layer on top of FTS5, but FTS5 stays the primary deterministic search.

---

## 🔧 UX and interaction

### "Session Select is a UX problem. Competitors auto-attach"

**Question:** Why make the user pick a session manually?

**Answer:** Because auto-attach makes sessions **anonymous**. A week later you cannot tell one UUID session from another.

Our approach:

- **The plugin never invents a name for you.** When a tab has no binding, the runtime marks it unbound and injects `[SESSION-SELECT]` (or `[SESSION-START]`) into the transform channel.
- **The agent asks, and the user names the session** — `feature-dark-mode`, `bug-42-fix` — via the `new` / `attach` commands.
- **After that, the name sticks.** The `bindings` table is the source of truth, so state is restored on reload instead of being lost.

> **Correction for v2.0.0:** there is **no** auto-attach, **no** 30-second timeout, and **no** `syntheticName` flag. Those were v1 behaviours and the code is gone. If you are looking for them, they are not in this release.

This is a deliberate trade: a name costs one keystroke at the start and saves the entire archaeology phase later.

### "There is no auto-capture of decisions — `add-decision` is manual only"

**Question:** Why aren't decisions captured automatically?

**Answer:** They are, but not by a tool command. The `add-decision` / `resolve-decision` / `add-problem` / `close-problem` commands **no longer exist** — the `decisions` and `problems` tables are no longer created or written to, and no command reaches them any more. Capture works like this:

**The agent writes (rules).** The agent **knows** when, what, and where to save. It reads the context, decides, and writes into the `MEMORY_*.md` file — without a confirmation round-trip. This is not "propose and ask"; it is the agent acting on its own judgement, driven by the memory rules.

**The plugin archives (database).** Independently of any decision, the runtime writes **every user and assistant text message** into SQLite, with no agent and no user involved. Only `text` parts are archived — tool calls, tool output, reasoning, attachments, and images are not. No decisions, no prompts — the history is simply recorded.

**The user forces a save (on demand).** If you want state pinned down for certain, say "save now" and the agent does it. That works at any moment and does not depend on the agent's discretion.

The main path is: **archive the user/assistant text → the agent decides what goes in the `.md` → the user can force a save.**

### "POST-COMPACTION is a crutch, not architecture"

**Question:** Why doesn't the plugin guarantee a save before compaction?

**Answer:** Because **v2.0.0 has no compaction hooks at all**. This is a real behavioural change, not a design nuance.

The runtime registers six hooks: `chat.message`, `event`, `experimental.chat.system.transform`, `experimental.chat.messages.transform`, `tool`, and `dispose`. There is no compaction listener, and there is no blocking "you must save" gate.

So the memory model is:

1. The agent writes to `MEMORY_*.md` **during** the work, as the rules require
2. The plugin archives user and assistant text on each `chat.message` and when the tab goes idle
3. Before a **manually triggered** compaction, **you** give the agent an explicit "save now" instruction so the archive is flushed first

Compaction destroys older messages. Because the plugin will not stop you, **the guarantee is behavioural, not mechanical**: flush the archive yourself before you compact. This is the trade v2.0.0 made — less machinery, and the durability duty moves to you and the agent.

---

## 📦 Code organization

### "One file is a monolith. It should be split into modules"

**Question:** Why is the whole plugin in one file?

**Answer:** OpenCode wants a **single-file plugin**:

- One file = copy and install
- No build, no webpack, no rollup
- Easy to audit — the whole code is in front of you

OpenCode loads a plugin as a single file, so there is nothing to split it into — and a runtime carrying FTS5, atomic writes, session bindings, 9 command handlers, locking, and DB recovery is compact. For comparison: a comparable VS Code extension spans 4–6 files and requires a build step.

### "generateSessionMd() is dead code — every call is commented out"

**Question:** If the calls are commented out, why is the function in the repository?

**Answer:** It isn't. `generateSessionMd()` and `generateSessionDb()` were **both removed** in the v2.0.0 rewrite. There is no library-style API of that kind any more.

The current invariant is simpler and stricter: the runtime creates a **new** `MEMORY_*.md` template only on `new`, only if the file does not exist, and only exclusively. Rewriting, appending to, renaming, and deleting an existing `MEMORY_*.md` are all forbidden unconditionally. After that first exclusive create, the file belongs to you and the agent.

---

## 🔒 Data and security

### "No import/export — your data is trapped on one machine"

**Question:** How do I move sessions to another machine?

**Answer:** Manually today. The database lives at:

```
<project>/MEMORIES/session-memory/opencode-memories.db
```

Not under `.opencode/` — the previous FAQ was wrong about that. The directory name and the database filename are both configurable via `MEMORIES/session-memory/config.json` (`memoriesDir` and `dbFile` keys); both values are sanitized on load and fall back to their defaults, `MEMORIES` and `opencode-memories.db`. Copy that directory to the other machine and it works.

**Roadmap P2:** `@memories export <sessionId> [json|md]` and `@memories import <file>`. Planned, but not critical for 2.0.0 — a project is usually worked on from one machine.

### "`@ts-expect-error` is a bad practice"

**Question:** Is the use of `@ts-expect-error` a sign of low-quality code?

**Answer:** Almost entirely. **v2.0.0 contains exactly one `@ts-expect-error`** — at the plugin's return value, where the SDK's tool definition expects Zod schemas for `args` while the plugin passes plain descriptors. The previous FAQ claimed ten; the rewrite removed the rest along with the SDK type mismatches that motivated them. What is left is one documented, local suppression at a known boundary, not a blanket one.

---

## 🚀 Comparison with competitors

### "How is your plugin better than other memory plugins?"

| Capability | opencode-memories | Competitors |
|-------------|:-----------------:|:-----------:|
| **Named sessions** | ✅ Yes (human names) | ❌ UUID only |
| **Multiple sessions per project** | ✅ Yes (in parallel) | ❌ One memory per project |
| **Cross-session search** | ✅ Yes (FTS5 + attribution guard) | ❌ No multiple sessions |
| **Atomic write (DB protection)** | ✅ Write-to-tmp + rename | ❌ fs.writeFileSync |
| **DB auto-recovery** | ✅ Automatic on load | ❌ SQLITE_CORRUPT = crash |
| **Automatic archiving** (user/assistant text + on idle) | ✅ Yes | ❌ Only on explicit save |
| **MEMORY file ownership** | ✅ Agent writes; runtime never overwrites, renames, or deletes | ❌ Runtime regenerates the file |
| **Hot-reload** | ✅ State restored from `bindings` | ❌ Lost on reload |
| **Single file** | ✅ 1 file, no build | ❌ Modules, build required |
| **Semantic search** | 🟡 P2 | ✅ Available |
| **Import/export** | 🟡 P2 | ❌ (also missing) |

---

> **Still have questions?** Open an issue on GitHub.
