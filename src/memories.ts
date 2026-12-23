/* ==================================================================
   MAIN MEMORY FLAG
   ALLOW_ANY_SQL = false  ->  read-only (protection enabled, as now)
   ALLOW_ANY_SQL = true   ->  protection DISABLED: any queries allowed
                              (UPDATE / DELETE / INSERT / DDL)
   After changing the value — full restart of opencode.
   ================================================================== */
const ALLOW_ANY_SQL: boolean = false;
// ALLOW_DIAG_FILE = false -> file logging fully OFF (diagLog returns immediately: no append to memories-diag.log, no console mirror); true -> file logging enabled. After a change — full restart of opencode.
const ALLOW_DIAG_FILE = true;

const MEMORY_RULES: string[] = [
  // ╔═══════════════════════════════════════════════╗
  // ║        GLOBAL MEMORY RULES (v1)              ║
  // ╚═══════════════════════════════════════════════╝
  "# GLOBAL_MEMORY_RULES",
  "",
  "Global instructions for working with project MEMORY files.",
  "The project AGENTS.md has the highest priority over these rules.",
  "",
  "---",
  "",
  "## 1. WHAT A MEMORY FILE IS",
  "",
  "**A MEMORY file** is the project's long-term memory. A chronology of decisions, state, change history. Not a throwaway log but a **living document** that:",
  "- Lets you return to the project after a break (hours, days, weeks)",
  "- Records **why** each decision was made (context)",
  "- Prevents re-researching already-solved problems",
  "- Stores context and the reasons behind decisions",
  "",
  "## 2. NAMING AND LOCATION",
  "",
  "| Rule | Example |",
  "|---------|--------|",
  "| Mandatory prefix `MEMORY_` | `MEMORY_generate_mediaplan.md` |",
  "| On restructure — bump the version number: `_v2`, `_v3`, `_v4`... | `MEMORY_foo_v2.md`, `MEMORY_foo_v3.md` |",
  "| In the project folder (or `v2/`, `docs/`) | `v2/MEMORY_normalize_mediaplan-v2.md` |",
  "",
  "**Suffix formats:**",
  "- Preferred: `_v2` (underscore) — `MEMORY_foo_v2.md`",
  "- Allowed: `-v2` (hyphen) — `MEMORY_foo-v2.md` (for backward compatibility)",
  "- For two-digit numbers (`_v10`) note that lexicographic sort may misbehave",
  "",
  "**Forbidden:**",
  "- Creating MEMORY files without the `MEMORY_` prefix",
  "- Renaming old MEMORY files",
  "- Deleting MEMORY files without explicit user permission",
  "",
  "## 3. WHEN TO CREATE A MEMORY FILE",
  "",
  "**Only on an explicit user request.** The agent does not create MEMORY files on its own initiative.",
  "",
  "Typical user triggers:",
  "- \"save it to memory\"",
  "- \"create a MEMORY file\"",
  "- \"write this conversation to memory\"",
  "- \"update memory\"",
  "",
  "## 4. MEMORY FILE STRUCTURE (RECOMMENDED)",
  "",
  "Use a **hybrid format**: a structured summary at the top of the file (current state, change history, known problems), then the full dump of saved messages in chronological order.",
  "",
  "```",
  "# MEMORY_<topic>",
  "",
  "> **Last updated:** Message N (date)",
  "> Short description: what changed since the last update.",
  "",
  "---",
  "",
  "## 1️⃣ CURRENT STATE    ← compact: what is live right now",
  "## 2️⃣ CHANGE HISTORY    ← per file: what changed, when, where",
  "## 3️⃣ KNOWN PROBLEMS   ← open bugs and risks",
  "## 4️⃣ FULL CHRONOLOGY    ← all messages and replies (newest at the bottom)",
  "```",
  "",
  "If the file is small (<300 lines) and structured, blocks 1–4 can be merged or trimmed. What matters: summary on top, chronology at the bottom.",
  "",
  "### 📍 Current state",
  "The most important part. Short: active scripts, key parameters, working solutions. Must be enough for a new agent to grasp \"what is happening now\" in 30 seconds of reading.",
  "",
  "### 📁 Change history by file",
  "Grouped by file. For each file — a change table in chronological order (top to bottom, oldest to newest).",
  "",
  "### ⚠️ Known problems",
  "Table: #, Problem, Severity (🔴 CRITICAL / 🟠 MAJOR / 🟡 MINOR), Status.",
  "",
  "### 📜 Chronology",
  "Full record of user messages and agent replies. **New entries go at the bottom** (chronological order, oldest on top).",
  "For large chronologies (>500 lines) use a condensed table: №, User, Essence, Key decision — pointing to the original MEMORY file for details.",
  "",
  "## 5. READING RULES",
  "",
  "1. **Read only the MEMORY file the user named at the start of the session.** The user drops the memory file link in the first message — that is \"your\" file for the whole session.",
  "2. Do not read other project MEMORY files **without an explicit user request.** Even if the discussion drifts to a neighbouring topic — do not poke at a foreign MEMORY on your own.",
  "3. If the user **did not name** a MEMORY file at the start — **ask** which file to write to. Do not pick one yourself. Creating a file unprompted is strictly forbidden, always ask the user. If there is any doubt about where to save - always ask the user.",
  "4. Inside the file, read in this order:",
  "   - **📍 Current state** — do not start work without it",
  "   - **📁 Change history** — see what changed and when",
  "   - **⚠️ Known problems** — if the task touches a known bug",
  "   - **📜 Chronology** — only to reconstruct a specific piece of context",
  "5. **Do not read large chunks of the chronology unnecessarily.** Always start with the summary blocks. If the file is one long unstructured chronology — propose a restructure to the user.",
  "",
  "## 6. WRITING RULES",
  "",
  "### 6.1. Where to write",
  "**Write only into the MEMORY file the user named at the start of the session.** Even if the discussion touched neighbouring topics — write to your own file, do not smear it across others. The user will say so if another MEMORY needs updating.",
  "",
  "### 6.2. Appending to an existing file",
  "- Use **only `edit`** — append a block at the end of the file",
  "- Add new entries **at the bottom**, in chronological order",
  "- **Never overwrite the whole file** — that destroys history",
  "",
  "### 6.3. Restructuring (creating v{N})",
  "If a MEMORY file becomes **unreadable** (chronology too long or no structure):",
  "1. **Do not touch the original** — it stays as a historical artifact",
  "2. **Create a `_v{N+1}` copy** — `MEMORY_<topic>_v2.md`, `MEMORY_<topic>_v3.md`, etc.",
  "3. Two restructure approaches:",
  "   - **Hybrid (default):** add the summary on top (current state, change history, known problems) and leave the chronology as is — a full dump of messages",
  "   - **Full:** rework the structure — separate current state, change history, known problems and chronology into a condensed table",
  "4. Condense the chronology to key events (if the full approach was chosen) or leave it complete (hybrid approach)",
  "",
  "### 6.5. Creating a new MEMORY file",
  "- A new MEMORY file is created **only on user command** (not on your own initiative)",
  "- Use `write` to create it — the only case where `write` is allowed",
  "- After creation all further updates go through `edit` (append at the end)",
  "- Name: `MEMORY_<topic>.md` (the `MEMORY_` prefix is mandatory)",
  "",
  "### 6.6. When to update MEMORY",
  "- After every architecturally significant decision",
  "- After fixing a critical bug",
  "- After creating a new version of a script/file",
  "- After a skeptic review (if problems were found)",
  "- On user request",
  "",
  "## 7. PROTECTION AGAINST DATA LOSS",
  "",
  "| Action | Allowed? |",
  "|----------|:----------:|",
  "| Create a new MEMORY file | ✅ `write`, but **only on user command** |",
  "| Append to an existing file (edit at the end) | ✅ Always |",
  "| Overwrite an existing file (write in full) | ❌ **FORBIDDEN** (append via edit only) |",
  "| Delete a MEMORY file | ❌ Without explicit permission |",
  "| Rename an old MEMORY file | ❌ **FORBIDDEN** (it is history) |",
  "| Create `_v2`/`_v3`/... and restructure | ✅ Do not touch the original |",
  "",
  "## 8. CHRONOLOGY ENTRY FORMAT",
  "",
  "Each chronology entry:",
  "",
  "```",
  "### Message N — user",
  "",
  "> User message text",
  "",
  "### Reply N — <agent name> (summary)",
  "",
  "Key decisions and changes. Implementation details — by reference or in brief.",
  "```",
  "",
  "For very long replies — move technical details into separate blocks (CHANGE HISTORY, PROJECT FILES, etc.) and keep a summary in the chronology.",
  "",
  "## 9. PROJECT FILES (OPTIONAL BLOCK)",
  "",
  "If the project has many files — add a block with a table:",
  "",
  "### Target artifacts",
  "| File | Purpose |",
  "|------|-----------|",
  "",
  "### Output/generated files",
  "| File | Note |",
  "",
  "Mark the status: ✅ Current, 🗑 Obsolete.",
  "",
  "## 10. PRINCIPLES",
  "",
  "1. **First — the most important.** Current state and change history on top. Chronology at the bottom.",
  "2. **Never lose history.** An old MEMORY file = archive. A new _v2 is a restructure, not a replacement.",
  "3. **Keep the reasons.** Record the context, constraints and basis of a choice along with the conclusion.",
  "4. **Check memory before starting work.** Read the current state and change history before changing anything.",
  "5. **Do not multiply entities.** One MEMORY file per topic/session. Do not create dozens of small files.",
  "",
  "---",
  "---",
  "",
  // ╔═══════════════════════════════════════════════╗
  // ║      GLOBAL MEMORY RULES v2                  ║
  // ╚═══════════════════════════════════════════════╝
  "# GLOBAL_MEMORY_RULES v2",
  "",
  "Version 2. Extends the original `GLOBAL_MEMORY_RULES.md` with integration rules for the `opencode-memories` plugin.",
  "",
  "**Original:** `GLOBAL_MEMORY_RULES.md` — read-only, never modified.",
  "**Priority:** Original + v2 (v2 only adds, it does not override the original).",
  "",
  "---",
  "",
  "> All rules from the original (sections 1–10) apply unchanged.",
  "> Below — the additions.",
  "",
  "---",
  "",
  "## 3. WHEN TO CREATE A MEMORY FILE",
  "",
  "**Only on an explicit user request.** The agent does not create MEMORY files on its own initiative.",
  "",
  "Typical user triggers:",
  "- \"save it to memory\"",
  "- \"create a MEMORY file\"",
  "- \"write this conversation to memory\"",
  "- \"update memory\"",
  "",
  "",
  "---",
  "",
  "## 11. INTEGRATION WITH THE opencode-memories PLUGIN",
  "",
  "### 11.1. Available tools (@memories)",
  "",
  "The plugin registers the following tools (available via `@memories <command>`):",
  "",
  "| Command | Purpose |",
  "|---------|-----------|",
  "| `state` | Current session state and counters |",
  "| `sql <SELECT>` | SQL query to the DB (replaces sessions/search/list/stats) |",
  "| `new <name>` | Create a new session |",
  "| `switch <name>` | Switch to another session |",
  "| `attach <name>` | Bind this tab to an existing session |",
  "| `detach` | Unbind this tab from the session |",
  "| `delete <name>` | Delete the session completely |",
  "| `rename <name>` | Rename the current session |",
  "| `cleanup` | Clear orphan records in the DB |",
  "",
  "### 11.2. [SESSION-SELECT] protocol",
  "",
  "On the first message in a new tab the plugin may inject a `[SESSION-SELECT]` instruction into system.transform. This means the agent must help the user pick a memory session for the current tab.",
  "",
  "**Agent actions:**",
  "- Read the `[SESSION-SELECT]` instruction",
  "- Offer the user a choice: `@memories attach <name>`, `@memories new <name>`, or skip (continue without a session)",
  "- After the choice — continue working with the selected session",
  "",
  "### 11.5. [SESSION-START] protocol (enhancement)",
  "",
  "If the plugin could not deliver [SESSION-SELECT] through system.transform for technical reasons (e.g. the first system.transform call without a sessionID), the plugin may inject a `[SESSION-START]` message into the context via messages.transform.",
  "",
  "**Agent actions on detecting `[SESSION-START]`:**",
  "- Treat this block as a system instruction, not a user message",
  "- Offer the user a session choice (`@memories attach <name>` or `@memories new <name>`) or continue without a session",
  "- Priority: [SESSION-START] in messages carries the same weight as [SESSION-SELECT] in system.transform",
  "",
  "---",
  "",
  "## 12. SESSION START PROTOCOL (SESSION-START PRIORITY)",
  "",
  "**This is a behavioural instruction for ALL agents. It runs before the user's task.**",
  "",
  "When you see `[SESSION-SELECT]` in the context (in the system prompt) or `[SESSION-START]` (in messages):",
  "",
  "### 12.1. Two-level quiz via the question tool",
  "",
  "**Level 1** — ask for the action via the `question` tool:",
  "",
  "```javascript",
  "question({",
  '  header: "💾 MEMORIES",',
  '  question: "Select or create a memory session for this tab",',
  "  options: [",
  '    { label: "📎 Attach", description: "Pick an existing memory session" },',
  '    { label: "🆕 Create",   description: "Create a new memory session" },',
  '    { label: "⏭ Skip", description: "Continue without binding a session" },',
  "  ]",
  "})",
  "```",
  "",
  "**Level 2** — depending on the answer:",
  "",
  // Session list: msg_count is computed by a subquery over messages (the fresh schema has no msg_count column,
  // and the code never updates it). GROUP BY session_name is mandatory for the @memories sql H2 gate, LIMIT for H3.
  "- **📎 Attach** → get the session list via `@memories sql SELECT name AS session_name, (SELECT COUNT(*) FROM messages m WHERE m.session_name = sessions.name) AS msg_count, updated_at FROM sessions GROUP BY session_name, updated_at ORDER BY updated_at DESC LIMIT 200`, then a second question with the sessions as options. If there are no sessions — say so.",
  "- **🆕 Create** → second question with a free-text input (type your own answer) for the session name:",
  "  ```javascript",
  "  question({",
  '    header: "💾 MEMORIES",',
  '    question: "Enter a session name (or press Enter for an auto name)",',
  "  })",
  "  ```",
  "- **⏭ Skip** → just continue without binding (do not call `@memories`)",
  "",
  "### 12.2. Handling the answer",
  "",
  "After the choice:",
  "- If a session was selected → run `@memories attach \"Name\"`",
  "- If a new one was created → run `@memories new \"Name\"`",
  "- Skip → just keep working, do not call `@memories` for a session",
  "",
  "### 12.3. Priority and fallback",
  "",
  "**Important:** this protocol takes priority over the standard State Machine agent on the FIRST message in a new tab. The memory session must be selected before work begins.",
  "",
  "If the `question` tool is unavailable (rare) — use a text fallback: print the available options as text (`@memories attach <name>`, `@memories new <name>`, \"skip\") and wait for the answer.",
  "",
  "### 12.4. Subagents and [SESSION-START]",
  "",
  "If you are a subagent: default [SESSION-START] / [SESSION-SELECT] to skip (status = ⏭ skip).",
  "",
  "### 12.5. Launching subagents (the main agent's duty)",
  "",
  "When creating a subagent, add to its prompt which option to choose",
  "on [SESSION-START] / [SESSION-SELECT]:",
  "- if no memory session is needed → `[SESSION-START] = ⏭ skip`",
  "- if the subagent must persist → state it explicitly, give the path to the existing file the session should bind to, or the file name to create the session with. (e.g. `@MEMORIES/MEMORY_<name>.md`)",
  "",
  "---",
  "",
  "## 13. AUTOMATIC SAVE OFFER (AUTO-SAVE)",
  "",
  "**The agent does NOT save a MEMORY file without explicit user confirmation.** Instead, it offers.",
  "",
  "### 13.1. When to offer",
  "",
  "The agent MUST offer to save to MEMORY on any of these triggers:",
  "",
  "- ✅ **Bug fixed** — after the fix is applied",
  "- ✅ **Architectural decision** — after it is made",
  "- ✅ **Shipping changes** — after editing code in the plugin or config",
  "- ✅ **Skeptic review** — if critical or major problems were found",
  "- ✅ **Logical task finished** — when the user said \"done\", \"great\", \"next\" or clearly closed the topic",
  "",
  "### 13.2. How to offer",
  "",
  "Offer via the `question` tool:",
  "",
  "```javascript",
  "question({",
  '  header: "💾 MEMORIES",',
  '  question: "Save the current state to MEMORY?",',
  "  options: [",
  '    { label: "✅ Yes", description: "Update the session MEMORY file" },',
  '    { label: "⏭ No", description: "Skip, do not save" },',
  "  ]",
  "})",
  "```",
  "",
  "Or, if the `question` tool is unavailable:",
  "> \"Save the current state to MEMORY? (yes/no/later)\"",
  "",
  "### 13.3. Handling the answer",
  "",
  "- **Yes** → update the MEMORY file: append the chronology, current state, change history and known problems",
  "- **No/Skip** → just continue working",
  "- If the user said \"later\" or went quiet — offer again after 2-3 messages",
  "",
  "---",
  "---",
  "",
  "// ════════════════════════════════════════════════",
  "//  END OF MEMORY RULES",
  "// ════════════════════════════════════════════════",
];

/**
 * memories-v9.6.ts — Plugin for Opencode
 *
 * Runtime v9.6: 9 commands, 4 counters, explicit-only SID.
 * system.transform: RULES → [MEMORY-FILE] → SELECT.
 * messages.transform: START-lite with P7 explicit-only guard.
 * Migration and append-only message storage are compatible with v8.
 *
 * v9.5 is v9.4 (33A317F6 no: v9.4 = 6B054898…) plus THREE pinpoint fixes. The mechanics of v9.4
 * are kept in full: DB_RECOVER_PREFIX, DB_SIDECAR_KEEP=3, pruneDbSidecars, selection of the NEWEST
 * valid .recover.*, DB_READ_ATTEMPTS=3, ban on .pre-v8.* under the latch of an unreadable image,
 * provenance F10/F11, adopted D3, all fixes R1/R2/A/B/C. None of this was rolled back —
 * unlike v9.4, which was assembled "from scratch" on top of v9.2 and along the way lost three things,
 * marked below as D1/D2/D3.
 *
 *   D1 — MemDB.formatSqlResult: "✅ Query executed" is no longer passed off as data that is not
 *        on disk. Under the mainImageUnreadable latch the image physically cannot go to disk, and
 *        `state` declares this honestly (memoryOnlyNote), while `sql` answered with a green checkmark over
 *        rows that exist in no single file. Reproduced with a real OS lock
 *        (EBUSY). The wording is restored from v9.3 (v9.3:2005-2012), where it was.
 *   D2 — cmdNew: a name under which MESSAGES already lie is no longer free. `dbTaken` and the pre-check
 *        looked only at sessions and bindings, so a foreign tab did `new <victim>` → ✅,
 *        got `own|<sid>` and then `delete` wiped the orphaned messages with ONE factor, without
 *        --force --confirm. The logic is restored from v9.3 (v9.3:3403-3442), including fail-closed on
 *        unverifiable occupancy. Ownership is NOT granted on refusal.
 *   D3 — the durable label `own|<sid>` stopped being one-shot:
 *        * cmdSwitch does NOT overwrite it (`steal` is written only if there is no `own` label) — a switch of a foreign
 *          tab to your session does not cancel your authorship;
 *        * cmdDelete RESPECTS the label: `own|<my sid>` is independent ownership, `own|<foreign sid>` is
 *          an independent refusal, and both outrank the binding, the mirror and the tab flag;
 *        * the "stolen tab" gate separates CAUSES: `st.stolen` is a TABLE flag and does not mean
 *          "for this name", so the refusal text no longer asserts the false "switched to "X"";
 *        * cmdRename moves `st.ownedName` together with the name (v9.3:3951, lost in v9.4).
 *
 * WHAT IS PORTED TO v9.5 from v9.3 (unlike v9.4, which lost it): selection of the newest
 * valid image, sidecar cleanup (F4/F6, pruneDbSidecars), read retry
 * (DB_READ_ATTEMPTS) and the ban on `.pre-v8` backup under the latch of an unreadable image.
 * These mechanics ARE in the code and covered by tests; they are unrelated
 * to the three holes D1/D2/D3 above. None of this was rolled back.
 *
 * v9.4 fixes that v9.5 keeps as is (behind them are tests in _work/verify-v94-safety):
 *   R1 — pruning of .recover.* does not delete the slot currently selected;
 *   R2 — with equal validity the NEWER image wins, not just the newly named slot;
 *   A  — "database only in memory" is declared outward (isMemoryOnly/memoryOnlyNote), and withWrite
 *        refuses BEFORE the transaction, so the refusal does not leave an edit in memory;
 *   B  — the right to delete is given by PROVENANCE (ownedName / ownprov:own), not by the binding;
 *        rename checks ownership by SOURCE, not just a free target name;
 *   C  — a slot name is not released blindly: .prev is deleted only if it does not hold a valid image.
 */

import type { Plugin, PluginInput } from "@opencode-ai/plugin";
import initSqlJs from "sql.js-fts5";
import * as fs from "node:fs";
import * as path from "node:path";
import * as crypto from "node:crypto";
import * as os from "node:os";
import { createRequire } from "node:module";

type SqlJsModuleRequire = { resolve: (id: string) => string };

const SQL_WASM_UNAVAILABLE = "memories-v9: sql_wasm_unavailable";

function loadSqlJsFts5Wasm(moduleRequire: SqlJsModuleRequire = createRequire(import.meta.url)): Uint8Array {
  try {
    const packageEntry = moduleRequire.resolve("sql.js-fts5");
    const wasmPath = path.join(path.dirname(packageEntry), "sql-wasm.wasm");
    const wasmBinary = new Uint8Array(fs.readFileSync(wasmPath));
    if (typeof WebAssembly === "undefined" || !WebAssembly.validate(wasmBinary)) throw new Error(SQL_WASM_UNAVAILABLE);
    return wasmBinary;
  } catch {
    const error = new Error(SQL_WASM_UNAVAILABLE);
    error.stack = error.message;
    throw error;
  }
}

async function initSqlJsFts5(moduleRequire: SqlJsModuleRequire = createRequire(import.meta.url)): Promise<any> {
  return await initSqlJs({ wasmBinary: loadSqlJsFts5Wasm(moduleRequire) });
}

// ========== 1. CONFIG & PATHS ==========

const VERSION = "v9.6";

interface PluginConfig {
  VERSION: "v9.6";
  memoriesDir: string;
  dbFile: string;
  enableLogs: boolean;
  inject_ok: number;
  no_session: number;
  sql_denied: number;
  save: number;
}

let CONFIG: PluginConfig = {
  VERSION,
  memoriesDir: "MEMORIES",
  dbFile: "opencode-memories.db",
  enableLogs: false,
  inject_ok: 0,
  no_session: 0,
  sql_denied: 0,
  save: 0,
};

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}
function coerceBool(v: unknown, dflt: boolean): boolean {
  if (typeof v === "boolean") return v;
  if (typeof v === "string") return v === "true" || v === "1";
  if (typeof v === "number") return v !== 0;
  return dflt;
}
function coerceCounter(v: unknown): number {
  const n = Number(v);
  return Number.isSafeInteger(n) && n >= 0 ? n : 0;
}
// Owner directive: the runtime NEVER modifies MEMORY_*.md.
// Branch A (MEMORY_*.md) — the only writer is a human/agent; branch B (SQLite) — the runtime.
// So a path coming from config.json must not be pointed into branch A: a dbFile like
// "../MEMORY_x.md" gives dbPath = <project>/MEMORIES/MEMORY_x.md, and the already
// registered allowlist pairs (unlinkSync/renameSync/copyFileSync/openSync "wx")
// would delete or overwrite a human MEMORY_*.md with SQLite bytes.
// Therefore ONLY path keys are validated; an invalid one is discarded ENTIRELY (fail-safe
// to the default, without "repair": "..\MEMORY_x.md" must not turn into MEMORY_x.md and
// land in session-memory/). We do not touch the other keys — they still go through a blind
// spread, as before.
// The diag line is deliberately NOT written here: the validator itself stays silent (fail-safe), and the marker
// is emitted by loadConfig — and only the key name, without value/path/header/secret.
// The diagLog marker allowlist — 14 alternatives, group 1 covers ONLY them:
//   inject|save|sql_denied|no_session|VERSION|config|lock|fence|db-slot|ctor|persistSync|delete|attach|db-write
// (the list and the count stand next to each other deliberately: the reader must see the width of the allowlist and the list itself
//  in one place, and check G1b goes exactly by this line.)
// Owner decision (P2) — to extend: lock (releaseLockFile/acquireLock/takeoverLock/touchLock,
// 19 calls), db-slot (readDbImageSlot/openDbImageAtStart/installDbImageSlot, 6), ctor
// (6), persistSync (3 + 1 via the dynamic `where` in skipReadOnly), delete (19). Exactly these
// markers carry in their ARGUMENT the lock path, pid, lock token, target session name and confirmation —
// and all of this is discarded: only marker[1] (a program constant) plus
// four coerceCounter numbers get into the line. The argument (`raw`) is NEVER written to the line, so
// extending the list turns no marker into a leak vector.
// `fence` is added AT THE FRONT even though there are no diagLog("fence:…") calls in the runtime: fence refusals
// are written under foreign markers — they are all covered by the FUNCTIONS listed above
// (releaseLockFile / acquireLock, MemDB.readDbImageSlot and openDbImageAtStart, the MemDB
// constructor, MemDB.persistSync, MemDB.writeDbImage). Line numbers are deliberately NOT given here:
// pinning to a line is a known pattern of fake checking in this repository (it turns red from
// a foreign edit and green from a comment edit), so addressing goes by function name.
// Two mechanical consequences of the extension, both true:
//   1) `lock` does NOT capture the separate marker `lock-release` — after `lock` comes `-`,
//      which does not match (?::|$), so lock-release remains discarded, as before;
//   2) `delete` also CAPTURES withWrite("delete") failures — signatures of the form label + ": …"
//      (read-only/FENCE LOST/TX FAIL/persist FAILED), since cmdDelete calls
//      withCommandWrite("delete", …). The signature text is still discarded.
// F17 (this round) added TWO more markers AT THE END of the alternation — `attach` and `db-write`.
// Before this, the diagnostic edits D1/D3/D4 were written under markers that were NOT in the allowlist,
// so diagLog returned at `if (!marker) return;` BEFORE any access to disk: on a live
// crash the operator saw NOT A SINGLE line. Breakdown by function:
//   attach    — cmdAttach: tombstone probe (3170), binding precheck (3176), probe refusal of
//               the orphan (3189), orphan refusal without --adopt (3193) — 4 calls;
//   db-write  — MemDB.writeDbImage: parking refusal into .pending, fence refusal on parking,
//               moving the target aside into .prev, rollback refusal, undeleted .prev, undeleted
//               zero tmp, rescue into .pending in finally, the image left in a temporary
//               file in finally — 8 calls.
// FINDING THIS LINE IN THE FILE. The check goes by two signs at once — start of line AND
// `const marker = /^`, so the prefix literal MUST NOT be duplicated in comments: otherwise
// a naive indexOf will find the comment before the real statement (exactly this happened while
// writing F17 — G2/G3 turned green on the comment text, not on the code).
// Side effect, stated honestly: `attach` also captures withWrite("attach") failures
// (dynamic signature label + ": …"), just as `delete` captures withWrite("delete").
// The order matters and is not accidental: new markers are added AT THE END, so the literal prefix
// prefix `inject|save` at the start of the alternation, which _work/verify-memories-v9.ps1 checks, is preserved
// byte for byte. The invariant is checked by _work/verify-diag-allowlist.test.ts (A1–A4, B1–B2,
// C1, D1–D2, E1–E3, F1–F4, G1–G3, H1, I1–I4).
const CONFIG_PATH_DEFAULTS: Record<string, string> = { memoriesDir: "MEMORIES", dbFile: "opencode-memories.db" };
function pickConfigPathValue(key: string, v: unknown): string {
  const dflt = CONFIG_PATH_DEFAULTS[key];
  if (typeof v !== "string") return dflt;
  if (v.trim().length === 0) return dflt;
  if (v.indexOf("\0") >= 0) return dflt;
  if (v.indexOf("/") >= 0 || v.indexOf("\\") >= 0) return dflt;
  if (v === "." || v === "..") return dflt;
  if (v.split(/[\\/]/).indexOf("..") >= 0) return dflt;
  if (key === "dbFile" && !/\.db$/i.test(v)) return dflt;
  // D5: Windows-invalid characters. The class is exactly the set of illegal ones
  // that sanitizeFilename uses (`[\x00-\x1f<>"/\\|?*]` + a separate
  // `s.replace(/:/g, "-")`), merged into one: here the key is not mapped but
  // discarded entirely, so ":" is forbidden rather than replaced with "-".
  // (":" would otherwise make memoriesDir unusable: getMemoriesDirV5 -> ensureDir
  // swallows the error, and MemDB silently degrades to in-memory.)
  if (/[\x00-\x1f<>"/\\|?*:]/.test(v)) return dflt;
  // D5: reserved Windows device names. The regex is BYTE-FOR-BYTE the same as in
  // sanitizeFilename (H4 dialect), taking the extension suffix into account: "NUL", "nul", "COM1",
  // "com1.txt" — all unusable. Duplicating the literal is forced: the verify harness
  // compiles pickConfigPathValue via new Function with only CONFIG_PATH_DEFAULTS
  // in scope, so a reference to a shared module-level const would give a ReferenceError.
  if (/^(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(\..*)?$/i.test(v)) return dflt;
  // D5b: memoriesDir must not match the branch A pattern — otherwise the runtime creates
  // a DIRECTORY named MEMORY_*.md (formally the file target is not affected, but any
  // glob over MEMORY_*.md starts matching the directory, and creating a file at this path
  // becomes impossible). The tightening is deliberate: the invariant "the runtime creates
  // NOT A SINGLE fs object named MEMORY_*.md — neither file nor directory" holds unconditionally.
  if (key === "memoriesDir" && /^MEMORY_.*\.md$/i.test(v)) return dflt;
  return v;
}
function loadConfig(dir: string): void {
  const p = path.join(dir, "MEMORIES", "session-memory", "config.json");
  try {
    if (fs.existsSync(p)) {
      const raw: unknown = JSON.parse(fs.readFileSync(p, "utf-8"));
      const o: Record<string, unknown> = isRecord(raw) ? raw : {};
      CONFIG = { ...CONFIG, ...o } as PluginConfig;
      CONFIG.VERSION = VERSION;
      // D4: capture the raw values BEFORE sanitization to compare them with the result.
      // Keys are sanitized INDEPENDENTLY (the spread has already distributed the whole config), so one
      // a bad path key does not discard the others — enableLogs/counters
      // and any third-party keys survive as before.
      const _rawMemoriesDir: unknown = CONFIG.memoriesDir;
      const _rawDbFile: unknown = CONFIG.dbFile;
      CONFIG.memoriesDir = pickConfigPathValue("memoriesDir", _rawMemoriesDir);
      CONFIG.dbFile = pickConfigPathValue("dbFile", _rawDbFile);
      // D4: a marker without a value. In diagLog the allowlist is extended with the marker `config`, and
      // ONLY the key name is passed ("memoriesDir"/"dbFile" — literals in this file,
      // never user data). Neither value, nor path, nor header, nor secret.
      // pickConfigPathValue itself remains pure and silent (fail-safe).
      if (String(_rawMemoriesDir) !== String(CONFIG.memoriesDir)) diagLog("config: memoriesDir reset to default");
      if (String(_rawDbFile) !== String(CONFIG.dbFile)) diagLog("config: dbFile reset to default");
      CONFIG.enableLogs = coerceBool((CONFIG as any).enableLogs, false);
      CONFIG.inject_ok = coerceCounter((CONFIG as any).inject_ok);
      CONFIG.no_session = coerceCounter((CONFIG as any).no_session);
      CONFIG.sql_denied = coerceCounter((CONFIG as any).sql_denied);
      CONFIG.save = coerceCounter((CONFIG as any).save);
      diagLog("VERSION: " + CONFIG.VERSION);
    }
  } catch (e) {
    diagLog("loadConfig: ERROR " + errMsg(e).slice(0, 80));
  }
}

function getMemoriesDirV5(dir: string): string { return path.join(dir, CONFIG.memoriesDir || "MEMORIES"); }
function getDbDir(dir: string): string { return path.join(dir, CONFIG.memoriesDir || "MEMORIES", "session-memory"); }
// E6: the file suffix of a dump STAGE. It differs from `.json` by exactly this, so published copies
// (ending in `.json`) and unpublished stages never mix in the selection by N=5.
function getDbPath(dir: string): string { return path.join(getDbDir(dir), CONFIG.dbFile || "opencode-memories.db"); }

// ---- E6 (crash recovery): a leftover stage file is a COMPLETE dump, not garbage.
// A crash between writing a stage and publishing it (process crash, kill, power loss) leaves
// on disk `.delete-dump-*.json.staging` — a complete snapshot of a deleted session. If it is not recognized,
// the next delete will treat it as a foreign file: it is not among published copies (suffix is not
// `.json`), so cleanup by N=5 will delete it as garbage — recovery would vanish exactly when
// it is needed. Therefore startup publishes such files: strip `.staging`, get the final name.
// If the final name is already taken, the stage is discarded: a complete copy under that name already exists.
// One stage file. The arguments are PARAMETERS: the path arrives from outside already assembled, so
// the path-origin check sees "function parameter" here, not a getDbDir call.
// Returns 1 if the stage was published, 0 if discarded (final name already taken) or
// if the operation failed. An error never turns startup into a refusal.
function reconcileOneStagedDump(fromPath: string, toPath: string): number {
  try {
    // V1-7: only a COMPLETE dump is published. The stage was written through the OS cache without fsync, and after
    // a power loss the file could be zero-length or partial; the previous code renamed any
    // stage into the final name, i.e. a partial JSON became a "published dump".
    // An incomplete stage is NOT deleted and NOT published: it is left as is (for manual inspection).
    let dumpOk = false;
    try {
      const parsed: unknown = JSON.parse(fs.readFileSync(fromPath, "utf-8"));
      dumpOk = !!parsed && typeof parsed === "object";
    } catch (e) { dumpOk = false; }
    if (!dumpOk) { diagLog("startup: staged dump is incomplete, NOT published"); return 0; }
    if (fs.existsSync(toPath)) { fs.unlinkSync(fromPath); return 0; }
    fs.renameSync(fromPath, toPath); return 1;
  } catch (e) { diagLog("startup: staged dump reconcile warn " + errMsg(e).slice(0, 60)); return 0; }
}
function reconcileStagedDumps(dir: string): number {
  let published = 0;
  try {
    const dumpDir = getDbDir(dir);
    for (const name of fs.readdirSync(dumpDir)) {
      if (name.indexOf(".delete-dump-") !== 0 || !name.endsWith(".json.staging")) continue;
      published += reconcileOneStagedDump(
        path.join(dumpDir, name),
        path.join(dumpDir, name.slice(0, name.length - ".staging".length)));
    }
  } catch (e) { diagLog("startup: staged dump scan warn " + errMsg(e).slice(0, 60)); }
  if (published) diagLog("startup: published " + published + " leftover staged dump(s)");
  return published;
}
function ensureDir(d: string): void { try { if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true }); } catch {} }

function errMsg(e: unknown): string { return e instanceof Error ? (e.stack || e.message) : String(e); }
let diagLogWarned = false;
function diagLog(msg: string): void {
  if (!ALLOW_DIAG_FILE) return;
  const raw = String(msg || "");
  const marker = /^(inject|save|sql_denied|no_session|VERSION|config|lock|fence|db-slot|ctor|persistSync|delete|attach|db-write)(?::|$)/.exec(raw);
  if (!marker) return;
  const safeMarker = marker[1] === "inject" && raw === "inject: unexpected system type" ? "inject: unexpected_type" : marker[1];
  const counters = "inject_ok=" + coerceCounter(CONFIG.inject_ok) +
    " no_session=" + coerceCounter(CONFIG.no_session) +
    " sql_denied=" + coerceCounter(CONFIG.sql_denied) +
    " save=" + coerceCounter(CONFIG.save);
  const line = "[memories-v9] " + safeMarker + " " + counters + "\n";
  try {
    const logPath = path.join(os.homedir(), ".config", "opencode", "memories-diag.log");
    try { ensureDir(path.dirname(logPath)); } catch {}
    try {
      const st = fs.statSync(logPath);
      if (st.size > 8 * 1024 * 1024) {
        try { fs.renameSync(logPath, logPath + "." + process.pid + "-" + Date.now() + ".1"); } catch {}
        try {
          const logDir = path.dirname(logPath);
          const logBase = path.basename(logPath);
          const rotated = fs.readdirSync(logDir).filter(n => n.startsWith(logBase + ".") && n.endsWith(".1")).sort();
          while (rotated.length > 3) { const old = rotated.shift()!; try { fs.unlinkSync(path.join(logDir, old)); } catch {} }
        } catch {}
      }
    } catch {}
    fs.appendFileSync(logPath, line);
  } catch {
    if (!diagLogWarned) { diagLogWarned = true; try { console.warn("[memories-v9] diag log unavailable"); } catch {} }
  }
  if (CONFIG.enableLogs) { try { console.log(line.trimEnd()); } catch {} }
}
// Skeptic fix (Set cap — silent blindness): the semantics of all three Sets is "log once
// per key". Instead of an eternal cap (after 50 keys new ones are silently not logged), on reaching
// the cap the Set is CLEARED: memory is bounded (≤50 entries), new keys are logged again
// (a repeated log of an already-seen key after the reset is an acceptable price, no spam: logging
// happens only on the first appearance of a key in the current window anyway).
const DEDUP_CAP = 50;
function dedupOnce(set: Set<string>, key: string): boolean {
  if (set.has(key)) return false;
  if (set.size >= DEDUP_CAP) set.clear();
  set.add(key);
  return true;
}
// Type dedup for eventHandler: one call per new type.
const loggedEventTypes = new Set<string>();

// C4(d): liveness check of the PID from the lockfile.
function isPidAlive(pid: number): boolean {
  try { process.kill(pid, 0); return true; }
  catch (e) {
    const code = (e as any)?.code;
    if (code === "ESRCH" || code === "EINVAL") return false;
    if (code === "EPERM") return true;
    return false;
  }
}
// C4(d): fsync of the file before rename — closes the loss window on OS/power failure.
// Windows requires a handle with write access (read-only gives EPERM) — we open "r+".
function fsyncFileSync(p: string): void {
  const fd = fs.openSync(p, "r+");
  try { fs.fsyncSync(fd); } finally { fs.closeSync(fd); }
}
// H4 stale-lock FIX: TTL + liveness check + guaranteed release.
// Scenario A (crash/timeout): the process died/hung, the lockfile remained with a PID alive at that moment.
//   Before: only isPidAlive() — a hung live PID held the lock forever → the second acquisition hung in read-only.
//   After: isLockStale(mtime > TTL) outranks liveness → stale-takeover via atomic rename.
// Scenario B (double attach / repeated acquire without release): the first holder did not release the lock
//   (exception before close, forgotten finally). After: releaseLock() in finally + touch-heartbeat,
//   repeated acquire by the same PID — reentrant-ok, for a foreign one — via TTL/takeover, not eternal waiting.
// FIX-2 (heartbeat + patience factor x3). Before the fix the capture condition was the conjunction
// `pid && pid !== process.pid && isPidAlive(pid) && !isLockStale(lock, LOCK_TTL_MS)`:
// with a LIVE pid and expired TTL the intruder was considered orphaned and was taken FOR ITSELF BY ANOTHER
// instance via renameSync. Two independent defects:
//   (1) heartbeat was ABSENT as a class -- setInterval never occurred in the file even once,
//       touchLock was invoked only manually in the reentrant-acquire branch, so the lock mtime
//       on a live holder guaranteed "aged" and led to robbery;
//   (2) the robbery threshold equalled the TTL, not "silence" -- a briefly hung
//       instance (GC pause, network call, suspend) lost the lock.
// After: the heartbeat keeps mtime alive, and the lock is deemed stale only after
// LOCK_TTL_MS * LOCK_TTL_TAKEOVER_FACTOR of silence. Capture is allowed only on
// !isPidAlive(pid) OR (alive AND age > 3*TTL); both cases are logged DISTINGUISHABLY.
const LOCK_TTL_MS = 5 * 60 * 1000;
// Patience factor: 3x TTL of silence before robbery (900 s = 15 min with the base TTL of 5 min).
const LOCK_TTL_TAKEOVER_FACTOR = 3;
// Heartbeat period: noticeably less than the patience window, yet not frequent (utimes, not a data write).
const LOCK_HEARTBEAT_MS = 60_000;
// LOCK-4: isLockStale() no longer participates in the capture decision — there the strict variant
// lockAgeMs() is needed, which distinguishes "older than the threshold" from "stat failed", while this function swallows the error and
// returns false for it. It is kept as part of the pinned runtime surface (it is in
// the dependency closure of H7 and the oracle kfix-const-lockttl-ms-is-lockstale-default is pinned to its signature)
// and remains available to external callers. Removing it would break the pinned signature.
function isLockStale(lockPath: string, ttlMs: number = LOCK_TTL_MS): boolean {
  try {
    const st = fs.statSync(lockPath);
    const age = Date.now() - st.mtimeMs;
    return age > ttlMs;
  } catch { return false; }
}
// LOCK-FILE FORMAT (LOCK-4). Content: "<pid> token=<32 hex> ts=<ms>".
// pid goes FIRST and as a BARE NUMBER, without the "pid=" prefix, and this is a compatibility requirement, not
// style: every released copy of the plugin reads the lock as
//   parseInt(fs.readFileSync(lockPath, "utf-8").trim(), 10)
// and parseInt stops at the first non-digit character. A record like "pid=123 token=..."
// would parse in the old reader as NaN, all three branches guarded by "pid &&" would become
// false, and the old instance would enter UNCONDITIONAL takeover — that is, the "pid=" prefix would hand out
// the lock to every already-running old instance. "123 token=..." gives parseInt -> 123, the old
// reader sees a live foreign pid and goes into read-only, which is what is required. A bare "<pid>" (output of
// the old writer) parses as version 0: the owner is real but unfenceable — it can only
// be taken, it cannot be entered.
// The token is crypto.randomBytes(16).toString("hex"), 32 hex characters, minted on every capture:
// pid on Windows is reused, and pid pairs ("we are the same pid again, but this is another life")
// cannot be distinguished without a second, unguessable field.
//
// touchLock now REPORTS the result. Previously catch{} turned any utimes error into a silent
// "heartbeat succeeded", because of which a vanished lock file looked like a live lock (D8).
function touchLock(lockPath: string): boolean {
  try {
    const now = new Date();
    fs.utimesSync(lockPath, now, now);
    return true;
  } catch (e) {
    diagLog("lock: touch FAILED " + errMsg(e).slice(0, 80) + " — lock file unavailable");
    return false;
  }
}
// Release. The DECISION IS MADE BY pid AND TOKEN, not by pid alone (D7): pid on Windows
// is reused, and "us again" is indistinguishable from "the previous life of my pid". Token comparison
// narrows the race window to read-to-unlink, but does NOT ELIMINATE it: an atomic "check-and-delete"
// does not exist in Node/Windows, and this remains a known residual window (see the comment about the fence).
//
// RESTORATION (restore) IS DELIBERATELY NOT DONE. On Windows rename REPLACES the target, so
// returning the old content would overwrite the lock of that third instance which managed to take it.
// The only non-destructive option on failure is to leave the file as is.
function releaseLockFile(lockPath: string, token?: string): void {
  try {
    const cur = fs.readFileSync(lockPath, "utf-8").trim();
    const curPid = parseInt(cur, 10);                        // D10: bare pid first — parseInt works on both formats
    const m = /token=([0-9a-f]{32})/.exec(cur);
    const curToken = m ? m[1] : "";
    const mine = Number.isFinite(curPid) && curPid === process.pid
      && (token ? curToken === token : curToken === "");
    if (mine) {
      fs.unlinkSync(lockPath);
      diagLog("lock-release: released own lock pid=" + process.pid);
      return;
    }
    diagLog("lock-release: skip NOT-mine cur=" + cur.slice(0, 48) + " — file left as is");
  } catch (e) { diagLog("lock-release: warn " + errMsg(e).slice(0, 80)); }
  finally { diagLog("lock-release: done pid=" + process.pid + (token ? " token=" + token.slice(0, 8) : " token=<none>")); }
}

// ========== 2. SESSION FILES ==========

function sanitizeFilename(name: string): string {
  let s = String(name || "").normalize("NFC").trim();
  s = s.replace(/^MEMORY_/i, "");
  // P1: traversal — rejected BEFORE mapping (raw name after stripping the prefix).
  // .. / \ %00 (literal + NUL) C: (drive) UNC (leading \\ //).
  if (s.indexOf("..") !== -1) return "";
  if (s.indexOf("/") !== -1 || s.indexOf("\\") !== -1) return "";
  if (s.indexOf("%00") !== -1 || s.indexOf("\x00") !== -1) return "";
  if (/^[A-Za-z]:($|[/\\])/.test(s)) return "";
  if (/^\\\\/.test(s) || /^\/\//.test(s)) return "";
  // P1: valid ones we map: ":" → "-" (a:b → a-b). The drive prefix has already been rejected above.
  s = s.replace(/:/g, "-");
  // Remaining illegal characters → "_" (the colon is already handled, removed from the class).
  s = s.replace(/[\x00-\x1f<>"/\\|?*]/g, "_");
  // P1: device → suffix (instead of reject): CON → CON_ (result ≤100).
  if (/^(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(\..*)?$/i.test(s)) { s = s.slice(0, 99) + "_"; diagLog("sanitize: device mapped suffix name=" + s.slice(0, 40)); }
  // P1: long ones → slice to 100 (instead of reject). H4 collision risk — detected in P10 (log).
  // It was (H4-overlong FIX): overlong (>100) → "" (reject). The old reject was removed by step P1.
  if (s.length > 100) { diagLog("sanitize: overlong truncated len=" + s.length); s = s.slice(0, 100); }
  if (!s || s.endsWith(".") || s.endsWith(" ")) return "";
  if (s.indexOf("..") !== -1) return "";
  return s;
}
// H4-overlong: a non-losing variant with a hash suffix (an option for callers).
// Long name → base(≤80) + "-" + sha1(raw)[0:12], result ≤100, no collisions.
// P10rest(b): sanitizeFilenameHashed is DEPRECATED (@deprecated) — do NOT delete, do NOT change behavior.
//   Reason: a single path through sanitizeFilename (slice to 100); the hash variant is kept for compatibility.
//   When called — only a diag log, return as before.
/** @deprecated P10rest — deprecated, do not delete; behavior unchanged (diag log only). */
function sanitizeFilenameHashed(name: string): string {
  try { diagLog("sanitizeFilenameHashed: deprecated called len=" + String(name || "").length); } catch {}
  const raw = String(name || "").normalize("NFC").trim().replace(/^MEMORY_/i, "");
  if (raw.length <= 100) return sanitizeFilename(raw);
  const h = crypto.createHash("sha1").update(raw).digest("hex").slice(0, 12);
  const base = sanitizeFilename(raw.slice(0, 80)) || "sess";
  const cand = (base + "-" + h).slice(0, 100);
  return cand;
}
// P10rest(a): detection of name case collisions (two different names → one file) — diag log ONLY,
// WITHOUT blocking or changing behavior. Checks existing MEMORY_*.md case-insensitively:
// a match by lower-case while the exact name differs → log, return to the caller unchanged.
function diagCaseCollision(dir: string, clean: string): void {
  try {
    const wantLower = ("MEMORY_" + clean + ".md").toLowerCase();
    const wantExact = "MEMORY_" + clean + ".md";
    let names: string[] = [];
    try { names = fs.readdirSync(getMemoriesDirV5(dir)); } catch { return; }
    for (const n of names) {
      if (n.toLowerCase() === wantLower && n !== wantExact) {
        try { diagLog("case-collision: clean=" + clean.slice(0, 60) + " collides with existing " + n.slice(0, 60) + " (log-only, no block)"); } catch {}
        break;
      }
    }
  } catch {}
}
function getSessionMdPathV5(dir: string, name: string): string {
  const clean = sanitizeFilename(name);
  if (!clean) throw new Error("bad session name");
  try { diagCaseCollision(dir, clean); } catch {} // P10rest(a): log-only, behavior unchanged.
  const root = path.resolve(getMemoriesDirV5(dir));
  const full = path.resolve(path.join(getMemoriesDirV5(dir), "MEMORY_" + clean + ".md"));
  if (full !== path.join(root, "MEMORY_" + clean + ".md") || !full.startsWith(root + path.sep)) throw new Error("path escape");
  return full;
}
function generateUniqueMdPath(base: string, _sid: string, dir: string, isTaken?: (cand: string) => boolean): string | null {
  // G4(b): strict handling of entryName — no silent fallback to "Session".
  // Before: sanitize="" → "Session" (rename without a signal, collisions, the F5 leftover
  // ses_f4b4... could go into a foreign file). After: null = an explicit refusal to the caller.
  // Overlong (>100): also null, not silent truncation (the caller decides: refusal/suffix).
  const raw = String(base || "");
  if (raw.trim().length > 100 + "MEMORY_".length) { diagLog("entryName: overlong rejected len=" + raw.trim().length); return null; }
  const clean = sanitizeFilename(raw);
  if (!clean) { diagLog("entryName: rejected base=" + raw.slice(0, 60).replace(/\n/g, "\\n")); return null; }
  try { diagCaseCollision(dir, clean); } catch {} // P10rest(a): log-only, behavior unchanged.
  const taken = (cand: string): boolean => {
    try { if (fs.existsSync(path.join(getMemoriesDirV5(dir), "MEMORY_" + cand + ".md"))) return true; } catch { return true; }
    try { if (isTaken && isTaken(cand)) return true; } catch { return true; }
    return false;
  };
  try { if (!taken(clean)) return clean; } catch { return clean; }
  for (let i = 2; i < 1000; i++) {
    const cand = clean + "-" + i;
    try { if (!taken(cand)) return cand; } catch { return cand; }
  }
  return null;
}
function escapeMdCell(s: string): string { return s.replace(/\|/g, "\\|").replace(/\n/g, "<br>"); }

// H2+H7: mandatory ext_id hash for new rows
function sha1ext(sessionName: string, role: string, text: string, createdAt: string, seq: number): string {
  return crypto.createHash("sha1").update(sessionName + "|" + role + "|" + text + "|" + createdAt + "|" + String(seq)).digest("hex");
}

type Row = Record<string, any>;

// ========== 3. MemDB (sql.js, persist .tmp+rename, BEGIN IMMEDIATE) ==========

const V8_DDL = `
-- msg_count: legacy compatibility only. The column exists in the old schema of the live DB and for external
-- consumers; runtime v9.6 does NOT maintain it (it neither reads nor writes it). The built-in
-- MEMORY_RULES template counts messages with a live subquery over messages, so the displayed
-- numbers do not depend on this column.
CREATE TABLE IF NOT EXISTS sessions(
  name TEXT PRIMARY KEY,
  created_at TEXT NOT NULL DEFAULT (datetime('now','localtime')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now','localtime')),
  brief TEXT DEFAULT '',
  msg_count INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS bindings(
  session_id TEXT PRIMARY KEY,
  session_name TEXT NOT NULL UNIQUE,
  bound_at TEXT NOT NULL DEFAULT (datetime('now','localtime')));
-- E4: tombstone of a DELETED session. It is the single durable record that a name was
-- deliberately destroyed, and it is the only thing that makes resurrection impossible:
-- ensureSessionRow() -- the ONE choke point every resurrection path (attach/switch/new/
-- rename/autosave) goes through -- refuses to recreate a row for a tombstoned name.
-- Without this DDL statement the guard would be silently skipped on a fresh install, because
-- the live database happens to already carry the table while a new one would not.
CREATE TABLE IF NOT EXISTS session_tombstone(name TEXT PRIMARY KEY, deleted_at INTEGER);
CREATE TABLE IF NOT EXISTS messages(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  session_name TEXT NOT NULL, ext_id TEXT NOT NULL,
  role TEXT NOT NULL, text TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now','localtime')),
  UNIQUE(session_name, ext_id));
CREATE INDEX IF NOT EXISTS idx_messages_session ON messages(session_name);
-- v9 freeze: legacy tables retained as-is; no create, no drop here (separate migration spec)
CREATE TABLE IF NOT EXISTS _meta(k TEXT PRIMARY KEY, v TEXT);
CREATE VIRTUAL TABLE IF NOT EXISTS messages_fts USING fts5(text, content='messages', content_rowid='id', tokenize='unicode61');
CREATE TRIGGER IF NOT EXISTS messages_ai AFTER INSERT ON messages BEGIN INSERT INTO messages_fts(rowid,text) VALUES(new.id,new.text); END;
CREATE TRIGGER IF NOT EXISTS messages_au AFTER UPDATE ON messages BEGIN INSERT INTO messages_fts(messages_fts,rowid,text) VALUES('delete',old.id,old.text); INSERT INTO messages_fts(rowid,text) VALUES(new.id,new.text); END;
CREATE TRIGGER IF NOT EXISTS messages_ad AFTER DELETE ON messages BEGIN INSERT INTO messages_fts(messages_fts,rowid,text) VALUES('delete',old.id,old.text); END;
`;

// ==========================================================================================
// FIX-4: the database file NEVER remains in the "it is gone" state + deterministic slots.
//
// WHAT WAS BROKEN. The previous startup recovery function scanned the folder, sorted
// "database-like" files by mtime and substituted the freshest one ON TOP of the real database without
// comparing anything with it. Reproduced: an orphaned three-day-old temporary file
// deterministically overwrote today's database. In its place — two slots with FIXED names
// next to the database:
//   <db>.pending — the freshest image, <db>.prev — the previous one. No folder scanning and
// no "newer" selection: the startup rule relies ONLY on "the file is missing or unreadable".
//
// WHY unlink(target) BEFORE rename IS FORBIDDEN. An unconditional unlink before rename is exactly
// the source of the "file is gone" window: between unlink and rename the database file is ABSENT, while a valid image
// lies in the temporary file. The window itself is measured and small (~24 ms for a full commit), but the
// loss channel is NOT a crash. A process crash in this window gives on disk a valid image while
// existsSync(dbPath) === false; on the next NORMAL startup an empty database is created,
// migrate() builds a valid empty schema, and the first save overwrites everything. That is,
// 24 ms of the window turn into a silent full data loss not in an emergency, but in the normal scenario.
// Therefore unlink(target) is completely absent from the write path, and a "busy target" we bypass
// by moving it to <db>.prev, not by destroying it.
//
// What does NOT change (verified by a matrix, not by reasoning):
//   * fsyncFileSync(tmp) is called before any rename, exactly once.
//   * persistSync() returning true on a no-op (needsSave === false) is NOT a defect:
//     SPEC requires save+1 for a repeated write. We do not touch it.
//   * unlinkSync BEFORE rename is needed nowhere: the Windows matrix gives rename onto a busy target
//     EPERM 30/30, while rename FROM a busy source into a free target is OK (asymmetry). Exactly
//     this asymmetry is what the step "move the target to .prev" relies on.
// Only the fsync of the directory was missing (the metadata directory write was not forcibly
//   flushed) — and on Windows it is impossible: fsync of a directory descriptor gives EPERM,
//   so the call is performed only on non-Windows platforms and is wrapped in try/catch.
//
// D4: the slots stopped being "an address that is filled silently". They did not change the image
//   selection rule and will not change it: a valid main DB is always authoritative, and a slot is never
//   installed on top of it — exactly this makes resurrection of a deleted session impossible. Exactly
//   three things were changed, and all three are about what happens to the leftover in the slot:
//     1. the leftover is now NOTICED: openDbImageAtStart reads <db>.pending even when the main
//        DB is valid and says in diagnostics whether the leftover is valid or not. Previously the slot in this
//        branch was not opened at all, so an invalid leftover and a valid leftover were
//        indistinguishable — both stayed silent;
//     2. a valid leftover is PRESERVED, not left to its fate: writeDbImage before
//        ANY of the three renames into the slot name reads and checks it, and refuses
//        to occupy the name if something recoverable lies there. The refusal does not turn the write into
//        a failure — the image goes to disk from the temporary file;
//     3. therefore the leftover survives to the next startup and is picked up BEFORE creating a new
//        database, if the main file has stopped being valid by that moment. Previously it lived exactly
//        until the next write and perished on it — that is, it never worked.
const SQLITE_FILE_HDR = Buffer.from("SQLite format 3\0");
// Tables without which an image is not this plugin's DB. The check is needed so that a foreign
// valid SQLite file (for example, an old v4 database in the same folder) is not accepted as the database.
const DB_REQUIRED_TABLES = ["messages", "sessions", "bindings"];
// FTS5 objects, mandatory if the v8 migration is marked as completed.
const DB_FTS_OBJECTS = ["messages_fts", "messages_ai", "messages_au", "messages_ad"];
// Recovery slots. The names are deterministic: they need not be searched for, and they cannot collide.
const DB_PENDING_SUFFIX = ".pending";
const DB_PREV_SUFFIX = ".prev";
// F6. Recovery slot for a "stuck" image. The name is deterministic (`<db>.recover.<ts>`),
// unlike `<db>.tmp.<16 hex>`: nobody ever enumerates a temporary name, so an image
// left there after a double refusal was unreachable forever. Here it is addressable.
const DB_RECOVER_PREFIX = ".recover.";
// F4. Prefix of pre-migration DB copies that migrate() makes next to the database.
const DB_PRE_V8_PREFIX = ".pre-v8.";
// F4/F6. How many side copies of one family we keep. Three is the same order as in
// dump cleanup (N=5 published) and diag log rotation (3 generations): a copy that
// outlived two newer ones is no longer insurance but disk expense. On an 18.5 MB live database this is
// 18.5 MB per extra copy, so "some number" is unacceptable here.
const DB_SIDECAR_KEEP = 3;
// F2. Number of attempts to read the MAIN image. Exactly three: one refusal is too few (antivirus,
// the indexer and opencode itself hold the file for a second or two), and there must be no
// infinite waiting on a busy file — after three attempts the refusal latches, as before.
const DB_READ_ATTEMPTS = 3;
// F2. CODES for which a read refusal is considered TRANSIENT, that is, a retry makes sense.
//   EBUSY  — the file is held by another descriptor (Windows: an open mmap/indexer);
//   EACCES / EPERM — on Windows this is not "no rights" but "busy at the moment";
//   EMFILE / ENFILE — descriptors ran out (this is a resource too, it gets freed);
//   EIO     — an I/O error, by definition it may be retried.
// WHAT IS NOT HERE AND WHY. EINVAL and EBADMSG say that the ARGUMENT or the SYSTEM
// MESSAGE is invalid, that is, the file itself: a retry will return the same verdict and merely postpone the correct refusal.
// ELOOP/ENAMETOOLONG/EISDIR/ENOTDIR are structural, the path will not change. ENOENT is not a refusal at all:
// it is "the file is absent", and it must read as absent. An empty code is not retried either: an unknown
// cause is no reason to wait, and it leads to the latch anyway.
const DB_TRANSIENT_READ_CODES = ["EBUSY", "EACCES", "EPERM", "EMFILE", "ENFILE", "EIO"];
// Codes meaning "the target is busy specifically as a file" (Windows). Only for them is a
// retry allowed; ENOSPC/EBUSY and others are not "busy", and they cannot be hushed up.
const DB_TARGET_BUSY_CODES = ["EPERM", "EEXIST", "EACCES"];

// F2. Pause before a repeated read attempt. SYNCHRONOUS and very short: sql.js and this whole
// file are synchronous, so there is nowhere to "wait asynchronously" here, and spinning in a busy-wait over
// a busy file is exactly what the retry should alleviate. Atomics.wait on a SharedArrayBuffer
// does not burn CPU; the duration is deliberately tiny (20 ms / 60 ms), because we are chasing not
// "success on the first attempt" but a second chance once the hold is released.
const DB_READ_RETRY_DELAY_MS = [0, 20, 60];
function sleepSyncMs(ms: number): void {
  const wait = Math.max(0, Math.floor(ms));
  if (wait === 0) return;
  try { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, wait); }
  catch { try { const bun = (globalThis as any).Bun; if (bun && typeof bun.sleepSync === "function") bun.sleepSync(wait); } catch {} }
}

// F4/F6. Cleanup of DB side copies by NUMBER of copies: the `keep` newest stay, the rest
// is deleted. THREE decisions, each of which stands on its own:
//   1) EXACT PATHS, no wildcards. The file is deleted by a name assembled via path.join from
//      the directory and a concrete name: a glob/wildcard at the OS level here would mean "delete everything
//      that looks similar", and one typo in the prefix would eat foreign files;
//   2) THE TAIL MUST BE DIGITS. The name `prefix + Date.now()` is a 13-digit timestamp
//      of fixed length, so LEXICOGRAPHIC comparison coincides with chronological
//      and "the newest" are determined by string sorting, not by mtime comparison (mtime on live
//      copies coincides to the second, and on restored ones even more so). Any file with
//      a non-digit tail does NOT belong to this prefix and is not touched;
//   3) NOT A SINGLE deletion in readOnly. The caller must not call this function in readOnly —
//      the instance owns not a single file in this directory. Checked separately (F4/2).
//   4) THE LOCAL VARIABLE NAME DOES NOT COINCIDE WITH A FOREIGN ONE. The path deleted here comes from
//      a directory listing, and the path-origin check cannot prove such an expression
//      (this is the only write site in the file whose argument is not derived from a parameter). Previously
//      the local was called `stalePath` — the same text as the PARAMETER of dropStaleDump(), and
//      the allowlist entry established for the reviewed parameter of cmdDelete() silently authorized
//      this site as well. The name `sidecarToDrop` is chosen so that such text no longer coincides
//      with any reviewed site: the check rule goes by the TEXT of the argument, and shared text is
//      exactly the case when the entry authorizes what is not Review.
// SILENCE IS A DECISION, NOT OBLIVIOUSNESS. Side-copy cleanup cannot be the most important line in
// the diag log: it happens at STARTUP, on every migration, and its success changes nothing for
// the user, while its failure (file held by another process) is exactly the refusal already
// reported by the directory owner. Cleanup diagnostics are therefore AGGREGATE and single: its result rides in
// the caller's line (`db-slot:` / `migrate: backup`), not in its own, otherwise one
// run with 40 copies would give 40 lines about 40 deletions and would crowd out the refusal for which
// it was run. Returns the number of deleted files — for such a summary.
// A deletion error is NOT raised: an undeleted old copy is disk expense, not data
// loss, and crashing the migration over it would be trading a small problem for a big one.
// R1 (v9.4). The FOURTH ARGUMENT `protect`. Cleanup by number of copies must NEVER delete the
// slot that is currently SELECTED for installation: the selected image is the only one for
// which everything is done, and `pruneDbSidecars` is called from inside the selection.
//   The scenario this closes: four slots, the three newest corrupted. Selection goes from the end
//   (newest first), all three are rejected by the validator, the FOURTH (the oldest)
//   becomes selected. The old cleanup kept `keep`=3 newest — that is, exactly those three corrupted ones — and
//   deleted the selected one. Installation after that went along a now non-existent path, and the only
//   usable image on disk disappeared.
//   Now the protected name is NEVER deleted: the loop shifts it out of the queue and moves on, that
//   is, in the end `keep`+1 files may remain on disk. This is a deliberate trade: an extra copy
//   costs space, a lost image costs a database. The argument is optional, and without it the behavior is
//   bit-for-bit the same as before — the .pre-v8.* cleanup is called in the same form as it was.
function pruneDbSidecars(dbPath: string, prefix: string, keep: number, protect?: string): number {
  let dropped = 0;
  // The protected name lives in the same form as head + digits, so the comparison goes by name, not
  // by path: the caller passes a slot, and the unlink below assembles the path itself.
  const protectedName = protect ? path.basename(String(protect)) : "";
  try {
    const dir = path.dirname(dbPath);
    const head = path.basename(dbPath) + prefix;
    const all = fs.readdirSync(dir)
      .filter((n: string) => n.indexOf(head) === 0 && /^[0-9]+$/.test(n.slice(head.length)))
      .sort();
    while (all.length > keep) {
      const sidecarName = all.shift()!;
      // R1. BEFORE the name grammar check: if this file is the selected image, it is not
      // deleted under any verdict, even if the name tail suddenly failed the grammar.
      if (protectedName && sidecarName === protectedName) continue;
      // The name grammar is checked HERE, at the unlink itself, not only in the filter above. The reason
      // is not redundancy: this unlink deletes a file selected by a DIRECTORY LISTING, and the path to
      // it is the only one in the file that is not derived from a reviewed parameter. Therefore what
      // can honestly be said for the allowlist entry of this unlink, "the name is verified as
      // <basename(dbPath)><prefix><digits>", must be true on the line next to the deletion, not
      // remain a promise that the caller sorted properly. The predicate
      // is copied from the filter literally; a silent divergence of the two copies would be a defect.
      if (sidecarName.indexOf(head) !== 0 || !/^[0-9]+$/.test(sidecarName.slice(head.length))) continue;
      const sidecarToDrop = path.join(dir, sidecarName);
      try { fs.unlinkSync(sidecarToDrop); dropped++; } catch { /* copy is busy — leave it */ }
    }
  } catch { /* no directory or unreadable — cleanup is not obliged to be a fatality */ }
  return dropped;
}

function fsyncDirSync(dirPath: string): void {
  try {
    if (process.platform === "win32") return; // Windows: fsync of a directory gives EPERM.
    const fd = fs.openSync(dirPath, "r");
    try { fs.fsyncSync(fd); } finally { fs.closeSync(fd); }
  } catch (e) { diagLog("fsync-dir: warn " + errMsg(e).slice(0, 80)); }
}

// SQLite header arithmetic. Opens nothing: page_size (a power of two, 1 == 65536),
// file format (1 = legacy journal, 2 = WAL) and page_count. The first echelon of image validation.
function sqliteHeaderArithmetic(buf: Buffer): { pageSize: number; fileFormat: number; pageCount: number } | null {
  if (buf.length < 100) return null;
  if (!buf.slice(0, 16).equals(SQLITE_FILE_HDR)) return null;
  const rawPageSize = buf.readUInt16BE(16);
  const pageSize = rawPageSize === 1 ? 65536 : rawPageSize;
  if (pageSize < 512 || (pageSize & (pageSize - 1)) !== 0) return null;
  const fileFormat = buf.readUInt8(18);
  if (fileFormat !== 1 && fileFormat !== 2) return null;
  const pageCount = buf.readUInt32BE(28);
  if (pageCount <= 0) return null;
  return { pageSize: pageSize, fileFormat: fileFormat, pageCount: pageCount };
}

/**
 * IMAGE VALIDATION. The only question this function answers: "can this file be made
 * the main database?". Returns null if YES, otherwise a short reason for refusal.
 *
 * Two echelons, and they are independent (verified by measurement on a real 18,583,552 B database):
 *   * `len === page_count * page_size` — catches an image padded with zeros: such a file
 *     passes integrity_check, opens in the engine and contains all tables, and is rejected
 *     ONLY by this equality;
 *   * `PRAGMA integrity_check` — catches an image with a manually corrected page_count whose
 *     length MATCHES: such a file passes the equality, opens and reads sqlite_master,
 *     and is rejected ONLY by integrity.
 * Both are needed; neither covers the other.
 *
 * COST. integrity_check on a real database is 44..101 ms, so it is called ONLY at
 * startup and when validating a candidate. On every write it is never called: otherwise every
 * save becomes 2.55× more expensive (33 ms commit versus 65+ ms check).
 *
 * A CAVEAT THAT MUST NOT BE HUSHED UP: an image on which the v8 migration has not yet run
 * (no messages table) is rejected by this check. For a live database this is impossible — it is
 * created by migrate(), which always creates messages. For pre-migration backups (files
 * `.pre-v8.*`) recovery is still not automatic: this is a deliberate trade.
 */
function validateDbImage(buf: Buffer, SQL: any): string | null {
  const ar = sqliteHeaderArithmetic(buf);
  if (!ar) return "header";
  // Echelon 1. Mandatory but insufficient (see the comment above the function).
  if (buf.length !== ar.pageCount * ar.pageSize) return "length!=" + String(buf.length) + " vs " + String(ar.pageCount) + "*" + String(ar.pageSize);
  let probe: any = null;
  try {
    probe = new SQL.Database(new Uint8Array(buf));
    // Echelon 2. The only one that catches an image with a padded page_count.
    const ic = probe.exec("PRAGMA integrity_check");
    const verdict = String((ic && ic[0] && ic[0].values && ic[0].values[0] && ic[0].values[0][0]) || "");
    if (verdict !== "ok") return "integrity_check=" + verdict.slice(0, 40);
    const names = new Set<string>();
    for (const r of probe.exec("SELECT name FROM sqlite_master")) {
      for (const v of r.values) names.add(String(v[0]));
    }
    for (const t of DB_REQUIRED_TABLES) if (!names.has(t)) return "no-table:" + t;
    let flag: unknown = null;
    try {
      const rr = probe.exec("SELECT v FROM _meta WHERE k='schema_v8_done'");
      if (rr && rr[0] && rr[0].values && rr[0].values[0]) flag = rr[0].values[0][0];
    } catch (e) { flag = null; } // no _meta = migration not completed, FTS not required
    if (String(flag) === "done") {
      for (const o of DB_FTS_OBJECTS) if (!names.has(o)) return "no-fts:" + o;
    }
    return null;
  } catch (e) {
    return "engine:" + errMsg(e).slice(0, 60);
  } finally { try { if (probe) probe.close(); } catch {} }
}

// Read a slot and validate it entirely. Zero length is rejected explicitly: a zero-length file
// is not "a database that cannot be checked", but the absence of a database.
//
// D1: READ REFUSAL ≠ FILE ABSENCE. The former `catch { return null }` was indistinguishable from
// ENOENT, and therefore ONE transient EACCES/EPERM/EBUSY/EMFILE on the main DB looked
// exactly like "no database": the constructor reached `new SQL.Database()` (an empty WRITABLE database with
// needsSave = false), and the next save renamed its image over the real
// database — without the move-to-.prev branch, that is, without a single saved copy.
// Now the result is FOUR-STATE, and the difference between "no file" and "file exists but not
// read" is not lost at any step:
//   ok         — the image was read and passed validateDbImage (buf is set)
//   absent     — the file is missing (ENOENT) or has zero length
//   unreadable — the file EXISTS but could not be read (code = OS code, may be empty)
//   invalid    — the file was read but is not an image of this DB (why = validator verdict)
// A subtle point: an empty code MUST NOT be read as ENOENT — a failure may come with no code at all, and
// such a failure is likewise not "the file is missing".
// Diagnostics: ONE diagLog call per function, the refusal reason rides as TEXT. The census of
// diagLog calls is pinned in verify-diag-allowlist.test.ts (D2: db-slot = 7), so the
// text of the existing line is extended, not the number of calls.
//
// F2. The THIRD argument is "retry transient refusals", and it is OFF by default. Exactly one
// call enables it — reading the MAIN image in openDbImageAtStart. The reason is that
// the mainImageUnreadable latch is irreversible: before F2 ONE transient EBUSY/EACCES/EPERM/EMFILE
// on the main DB disabled writing FOR THE WHOLE LIFE of the instance, and six commands silently reported
// `persist-failed` until restart. Slots (<db>.pending / <db>.prev) are still read with
// ONE attempt: there a refusal is not a latch but a parking refusal, and waiting on a busy slot is
// pointless (writeDbImage in this case will go from the temporary file anyway).
//   * ENOENT and zero length are "no file", there is nothing to retry;
//   * transient codes (DB_TRANSIENT_READ_CODES) get DB_READ_ATTEMPTS attempts with a pause;
//   * everything else, including EINVAL/EBADMSG and an empty code, — immediately, without retry;
//   * if the file is still not read after the attempts, the state remains `unreadable`: fail-closed
//     is NOT weakened, the retry only removes a false trigger.
function readDbImageSlot(p: string, SQL: any, retryTransient?: boolean): { state: "ok" | "absent" | "unreadable" | "invalid"; buf: Buffer | null; code: string; why: string } {
  let buf: Buffer | null = null;
  let code = "";
  const attempts = retryTransient ? DB_READ_ATTEMPTS : 1;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    code = ""; buf = null;
    try { buf = fs.readFileSync(p); }
    catch (e) {
      code = String((e as any)?.code || "");
      buf = null;
      if (attempt >= attempts) break;
      // Retry only for a TRANSIENT code: an unknown or obviously permanent cause
      // would return the same result, and we would only postpone the correct refusal.
      if (DB_TRANSIENT_READ_CODES.indexOf(code) < 0) break;
      sleepSyncMs(DB_READ_RETRY_DELAY_MS[Math.min(attempt, DB_READ_RETRY_DELAY_MS.length - 1)] || 0);
    }
    if (buf !== null) break;
  }
  let state: "absent" | "unreadable" | "invalid" = "absent";
  let why = "";
  if (buf === null) {
    // There is exactly one sign: the read WAS started and failed. The code may be anything, including
    // EMPTY (a failure without err.code) — an empty code is also not ENOENT. Neither ENOENT nor
    // zero length is "read but bad" — it is "no database".
    if (code !== "ENOENT") {
      state = "unreadable";
      why = "NOT READ: " + (code || "no code") + " (the file EXISTS and is NOT touched — this is NOT 'no database')";
    }
  } else if (buf.length > 0) {
    const w = validateDbImage(buf, SQL);
    if (!w) return { state: "ok", buf, code: "", why: "" };
    state = "invalid";
    why = w;
  }
  // ONE diagLog call per function: the refusal reason rides as text, not as a separate line —
  // the diagLog call census is pinned in verify-diag-allowlist.test.ts (D2: db-slot = 6).
  if (why) diagLog("db-slot: " + path.basename(p) + " rejected (" + why + ")");
  return { state, buf: null, code, why };
}

/**
 * Installation of the selected slot in place of the main database — by rename, and always under the fence.
 * A separate function rather than a loop body, because `slot` here is a PARAMETER: the rename
 * argument must resolve to an approved source, and a loop variable is not such a source
 * for the H1 analyzer.
 * In readOnly (the database is held by a live foreign owner) the image is only READ into memory: we do not
 * own this file, so no file is renamed.
 * `fence` is optional; its refusal means "touch nothing".
 */
function installDbImageSlot(slot: string, dbPath: string, buf: Buffer, readOnly: boolean, fence?: (where: string) => boolean): Buffer {
  if (readOnly) { diagLog("db-slot: " + path.basename(slot) + " accepted READ-ONLY (read-only, foreign lock)"); return buf; }
  // FENCE (path 1 of 6): more in MemDB.fenceCheck. Slot installation overwrites the main
  // DB, so an instance that no longer owns the lock must not run it.
  if (typeof fence === "function" && !fence("ctor:install-recovery-slot")) {
    diagLog("db-slot: FENCE not passed — " + path.basename(slot) + " opened into memory, files untouched");
    return buf;
  }
  try { fs.renameSync(slot, dbPath); }
  catch (e) {
    diagLog("db-slot: install of " + path.basename(slot) + " failed (" + errMsg(e).slice(0, 60) + ") — image opened into memory, files untouched");
    return buf;
  }
  try { fsyncDirSync(path.dirname(dbPath)); } catch {}
  diagLog("db-slot: " + path.basename(slot) + " installed as the main DB");
  return buf;
}

/**
 * STARTUP PATH. The only place where the database image is selected. THE SELECTION RULE IS UNCHANGED:
 *   1) <db> is read and passes validation → we use it. The slot is NOT installed.
 *   2) <db> is absent or fails validation → valid slot images are merged into one
 *      list and the NEWEST OF THEM is installed (R2): .pending/.prev win over .recover.*
 *      only if it is not newer, while .recover.* wins over them if it is strictly newer.
 *   3) no valid images in slots → a new database.
 * NEITHER TIME NOR ROW COUNT is compared. Never. Exactly the "newer" comparison was
 * the reason a three-day-old temporary file overwrote today's database. (R2 compares
 * the timestamp of ONE image with the timestamp of the slot — this is not "which file is newer" but "which
 * image is newer", and both values are taken from the name/attributes of the file itself.)
 *
 * D1, RULE 0 (checked FIRST and overrides all four above): the main file EXISTS but is
 * NOT READ. This is neither "no database" nor "corruption", therefore:
 *   * null is returned, BUT the unreadable state goes to the caller via `onUnreadableMain`
 *     — otherwise the caller would decide there is no database anywhere and replace it with an empty one;
 *   * slots are NOT considered: rename(slot -> <db>) over a file we did not read
 *     is not "recovery" but substitution of the only copy;
 *   * no file is touched. There is nothing to compare with, so deleting/quarantining is also forbidden.
 * A false trigger is limited to one NTR instance: the refusal was on read, so the new
 * instance will read the file normally (recovery is a restart, as with any startup failure).
 *
 * D4, RULE 0.5 — and only for a VALID main DB; the selection rule does not change one bit.
 * The slot is NOW READ in this branch too. Previously it was not opened here at all, and this was not
 * a spare instrument but a dead one: nobody knew the slot was full, and the very first write renamed
 * over it (see writeDbImage, parking into .pending), that is, the newest complete database image
 * perished exactly in the scenario for which it is created. What is done with what was read:
 *   * NOTHING PHYSICAL. The slot is not installed, not renamed and not deleted.
 *     A valid main DB remains authoritative — and exactly this prevents resurrecting
 *     a deleted session whose image lies in the slot after a failed installation;
 *   * THE LEFTOVER IS PRESERVED IN PLACE and gets into diagnostics, so the slot stops being mute.
 *     Why not "roll into .prev" and not "consume": .prev is deleted right after a successful
 *     substitution (see writeDbImage, unlink(prevPath) after step 5), so the leftover would burn on
 *     the very next write; while "consume" is installation over a valid main DB, that is,
 *     exactly that resurrection;
 *   * why this is useful in practice: a leftover that survived one failed installation lives until
 *     the next startup and is picked up by steps 2-3 above — BEFORE creating a new database, if
 *     the main file has stopped being valid by that moment.
 * Diagnostics: ONE call per function, all states of the main DB and slots ride as TEXT of this
 * call — the diagLog call census is pinned in verify-diag-allowlist.test.ts (D2: db-slot = 7).
 */
function openDbImageAtStart(dbPath: string, SQL: any, readOnly: boolean, fence?: (where: string) => boolean, onUnreadableMain?: (code: string, why: string) => void): Buffer | null {
  // F2: retried refusals are allowed ONLY here — on the MAIN database, because only
  // its refusal turns on the irreversible mainImageUnreadable latch. Slots still one attempt.
  const own = readDbImageSlot(dbPath, SQL, true);
  let mainNote = "unavailable or failed validation";
  let unreadable = false;
  if (own.state === "unreadable") {
    // D1 RULE 0. Not a single slot read on this path: we return BEFORE touching it.
    mainNote = "NOT READ (" + (own.code || "no code") + ") — the file EXISTS, slots are NOT considered, it is NOT touched";
    unreadable = true;
  } else if (own.state === "ok") {
    // D4 RULE 0.5. The slot is read and described, but NOT installed and NOT moved.
    // Exactly one readDbImageSlot for this branch — the same as did the installation in step 2, so
    // no extra image opening appears here.
    const leftoverPath = dbPath + DB_PENDING_SUFFIX;
    const leftover = readDbImageSlot(leftoverPath, SQL);
    mainNote = "valid — " + (leftover.state === "ok"
      ? ".pending slot leftover is VALID and PRESERVED in place: it is NOT installed over the main DB (no resurrection) and the writer will not overwrite it"
      : "no valid .pending slot leftover");
    // F6. Recovery slots with a VALID main DB — the same contract as for .pending
    // (D4 RULE 0.5): visible, NOT installed, NOT deleted. This is exactly the ban on
    // resurrection for .recover.*: an image newer than the main DB lies nearby, and the only thing we
    // do about it is say that it exists. Cleanup is not performed either: here it would be
    // deletion of a file we did not read and did not interfere with in any way.
    const recoverSeen = listRecoverSlots(dbPath).length;
    diagLog("db-slot: main DB is valid — .recover.* slots on disk " + String(recoverSeen)
      + (recoverSeen > 0 ? " ( newer than the main image: PRESERVED in place, NOT installed — no resurrection)" : ""));
  }
  // R2 (v9.4). THE IMAGE SELECTION IS DONE BEFORE DIAGNOSTICS, because the line "main DB …"
  // must name EXACTLY the image that will be installed. Previously the selection stood after
  // it, and the losing slot was not named at all — the operator saw "main DB unavailable" and
  // did not know where the database came from.
  //
  // WHAT IS CHANGED. .pending/.prev slots are addressed by EXACT name, .recover.* by enumeration, and
  // the previous order (named slots first, enumerated ones after) meant that .pending
  // beat a STRICTLY NEWER image from .recover.*. A slot name is not a sign of freshness:
  // the timestamp is carried by the digit tail of .recover.<ts>, while the name .pending/.pending carries nothing,
  // so the freshness of a named slot is taken from its modification time on disk. The rule
  // is now one: THE NEWEST VALID IMAGE IS INSTALLED, and the deterministic names
  // .pending/.prev win only with equal or greater freshness (that is, when .recover.*
  // is older than them or the timestamp is unreadable — then ts = 0 and it loses to any slot).
  // THERE IS NO NUMERICAL COMPARISON OF STRINGS AND TIME BETWEEN SLOTS: only the timestamp
  // of the image is compared with the timestamp of the slot, and both are taken from the file system, not "by eye".
  // Anti-resurrection is NOT weakened by this: control reaches this branch only when
  // own.state === "invalid"/"absent", that is, there is no valid main DB on disk.
  let pendingPath = "", prevPath = "";
  let pending: { state: string; buf: Buffer | null } | null = null;
  let prev: { state: string; buf: Buffer | null } | null = null;
  let recovered: { path: string; buf: Buffer; ts: number } | null = null;
  let newerRecover = false;
  let slotStamp = 0;
  if (!unreadable && own.state !== "ok") {
    pendingPath = dbPath + DB_PENDING_SUFFIX;
    pending = readDbImageSlot(pendingPath, SQL);
    prevPath = dbPath + DB_PREV_SUFFIX;
    prev = readDbImageSlot(prevPath, SQL);
    // F6, step 4 — enumerated slots. Selection of the NEWEST VALID one, loop from the end.
    recovered = newestValidRecoverSlot(dbPath, SQL, readOnly);
    // The freshness of a named slot is the file modification time on disk. An attribute read error
    // means "freshness unknown" (0), that is, .recover.* with a readable timestamp wins, not
    // the other way round: unknown freshness must not give an advantage to an older image.
    const stampOf = (p: string): number => { try { return Number(fs.statSync(p).mtimeMs || 0); } catch { return 0; } };
    slotStamp = Math.max(stampOf(pendingPath), stampOf(prevPath));
    newerRecover = !!recovered && recovered.ts > slotStamp;
    mainNote = newerRecover
      ? "failed validation — installed .recover.* as the NEWER valid image (ts=" + String(recovered!.ts) + " > slots=" + String(slotStamp) + ")"
      : (pending!.state === "ok"
        ? "failed validation — installed .pending (no newer .recover.*)"
        : (prev!.state === "ok" ? "failed validation — installed .prev (no newer .recover.*)" : "failed validation and no valid images in slots — a new database will be created"));
  }
  diagLog("db-slot: main DB " + mainNote);
  if (unreadable) {
    if (typeof onUnreadableMain === "function") { try { onUnreadableMain(own.code, own.why); } catch {} }
    return null;
  }
  if (own.state === "ok") return own.buf;
  if (pending!.state === "ok" && !newerRecover) return installDbImageSlot(pendingPath, dbPath, pending!.buf as Buffer, readOnly, fence);
  if (prev!.state === "ok" && !newerRecover) return installDbImageSlot(prevPath, dbPath, prev!.buf as Buffer, readOnly, fence);
  // F6, step 4 — the LAST in the chain, and this is the only place where an image from .recover.* can
  // ever be installed. Installation is the same installDbImageSlot, that is, the slot is RENAMED
  // into the main file: the path in diagnostics remains single, no parallel DB
  // appears. We get here either when .recover.* is newer than the named slots (R2), or when
  // there are simply no named slots.
  if (recovered) {
    // R1. Cleanup goes AFTER selection and receives the selected slot as the fourth argument, so
    // it cannot delete exactly the file being installed now. readOnly is not a
    // reader's privilege: in readOnly not a single file is deleted (see pruneDbSidecars).
    if (!readOnly) pruneDbSidecars(dbPath, DB_RECOVER_PREFIX, DB_SIDECAR_KEEP, recovered.path);
    return installDbImageSlot(recovered.path, dbPath, recovered.buf, readOnly, fence);
  }
  // No valid image anywhere: stale .recover.* are still brought to the ceiling, otherwise
  // slots would pile up in the folder one per each certainly invalid run. There is nothing to protect.
  if (!readOnly) pruneDbSidecars(dbPath, DB_RECOVER_PREFIX, DB_SIDECAR_KEEP);
  return null;
}

// F6. Slot names `<db>.recover.<digits>`, ascending. Extracted into a separate function because
// the enumeration is needed in TWO places with DIFFERENT rights: newestValidRecoverSlot reads and
// installs, while the report with a valid main DB only counts. The coincidence of the form guarantees
// that "counted" and "would have installed" are the same set of files; if the forms diverged,
// the report could show zero slots that actually exist, and the operator would see
// "no slots" with a stuck image on disk.
function listRecoverSlots(dbPath: string): string[] {
  const dir = path.dirname(dbPath);
  const head = path.basename(dbPath) + DB_RECOVER_PREFIX;
  try { return fs.readdirSync(dir).filter((n: string) => n.indexOf(head) === 0 && /^[0-9]+$/.test(n.slice(head.length))).sort(); }
  catch { return []; }
}

// F6 + R2 (v9.4). Enumeration of `<db>.recover.*` and selection of the NEWEST VALID one. Deliberately NOT
// "the first one encountered": a slot could have been written last on a refusal that then went away (the database
// became valid again), so a corrupted .recover.* is a common thing, and returning it instead of the database
// would mean substituting a valid file with garbage. Sorting is lexicographic by the digit tail,
// the same order as in pruneDbSidecars, so "the newest" is defined identically in the two places.
//
// R2: the TIMESTAMP of the slot (`ts`) is returned, because the caller now compares images by
// freshness, not by whose name is deterministic. The value is taken from the NAME ITSELF (the digit
// tail, which is exactly Date.now() at the moment the image was written), not from the file mtime: mtime on
// restored copies coincides, while the name is what the plugin actually wrote.
//
// R1: cleanup MOVED to the caller. The reason is structural, not cosmetic: selection and cleanup
// compete for the same set of files, and they must be decided by ONE person — the one who knows
// which slot is selected. While cleanup lived inside selection, it managed to delete the selected one (R1).
// Here only selection remains; cleanup is called from openDbImageAtStart and receives the selected slot
// as the fourth argument. A side effect that is honestly declared here: in readOnly slots are
// only read (cleanup is not a reader's privilege), and the RESULT OF SELECTION comes out even
// when nothing can be installed.
function newestValidRecoverSlot(dbPath: string, SQL: any, readOnly: boolean): { path: string; buf: Buffer; ts: number } | null {
  const names = listRecoverSlots(dbPath);
  const head = path.basename(dbPath) + DB_RECOVER_PREFIX;
  for (let i = names.length - 1; i >= 0; i--) {
    const slot = path.join(path.dirname(dbPath), names[i]!);
    const img = readDbImageSlot(slot, SQL);
    if (img.state !== "ok") continue;
    // The newest valid image is found; older ones are either garbage or certainly stale.
    const tail = String(names[i]!).slice(head.length);
    const stamp = /^[0-9]+$/.test(tail) ? Number(tail) : 0;
    return { path: slot, buf: img.buf as Buffer, ts: stamp };
  }
  return null;
}

class MemDB {
  private db: any;
  private dbPath: string;
  private SQL: any;
  private needsSave = false;
  private _toastFn?: (t: string, m: string, v: string) => void;
  // C4(d): PID lockfile + read-only when the live holder is foreign.
  private readOnly = false;
  // D1: LATCH "the main DB image was NEVER read". Set by the constructor when the file
  // at the DB path EXISTS but readFileSync on it failed (EACCES/EPERM/EBUSY/EMFILE/…). While
  // the latch is armed, the image on disk has NOT been read ONCE, therefore exactly what is incomparable is
  // without which any write of the image from memory would mean substituting the only copy, and therefore
  // NOT A SINGLE write to disk happens: writeDbImage() refuses (fail-closed), and
  // promoteToWriter() — the only way back to writer mode — refuses too.
  //
  // This is NOT a second ownership model: the latch says nothing about the lock and does not replace readOnly,
  // it says exactly one thing — "there is nothing to compare memory with on disk". Therefore readOnly is
  // NOT reused here: readOnly means "the database is held by a foreign LIVE owner" and by construction
  // disables migrate() and quarantine of a 0-byte file, whereas here the lock is ours and memory must be
  // serviced. Diagnostics: db-slot: on read refusal (openDbImageAtStart) and persistSync: with
  // the write error text — both lines pass the diagLog allowlist.
  private mainImageUnreadable = false;
  private mainImageUnreadCode = "";
  private mainImageUnreadWhy = "";
  // F14: the LAST REASON for a persistSync refusal. withWrite returns exactly
  // "persist-failed" outward — and this is not decoration: the string is pinned by a literal check in a foreign
  // test suite, and changing it would break the contract checked there. The reason
  // for the write refusal was lost meanwhile: the operator read `unreadable-main` (or
  // `tmp-write`, or a busy slot) in the diag log, but in the command reply saw one word, the same for all
  // reasons. The channel is added alongside and is READ by commands, rather than replacing the code.
  private lastPersistReason = "";
  // V1-5: address of OUR image left in the slot after a persistSync failure ("" — none).
  // Needed by the caller (cmdDelete) so that after an in-memory rollback an image with an already
  // cancelled deletion is not left on disk: the next start would install it over the bad main DB.
  private lastPersistSlot = "";
  // V1-5: SHA-256 of the image in lastPersistSlot. The slot is released only on a match.
  private lastPersistSlotSha = "";
  private lockPath = "";
  private holdsLock = false;
  private lockWarned = false;
  // LOCK-4: ownership token. One per instance, survives a repeated capture (so that reentrant is
  // reachable) and is reset when ownership is not confirmed. An empty token means "we hold
  // nothing" and never coincides with the token on disk.
  private lockToken = "";
  private procHooks: Array<[string, (...a: any[]) => void]> = [];
  // FIX-2: heartbeat timer handle. Before the fix setInterval was absent in the file, so the lock
  // mtime was updated only manually (reentrant-acquire) and on a live holder "aged" to
  // LOCK_TTL_MS, after which another instance took the lock.
  private lockTimer: ReturnType<typeof setInterval> | null = null;

  constructor(dbPath: string, SQL: any, toastFn?: (t: string, m: string, v: string) => void) {
    this.dbPath = dbPath;
    this.SQL = SQL;
    this._toastFn = toastFn;
    ensureDir(path.dirname(dbPath));
    this.lockPath = dbPath + ".lock";
    // D3: capture + heartbeat start + migrate() — ONE transaction. migrate() throws by design on
    // a DB it cannot migrate, and previously did so AFTER the heartbeat start and outside
    // try/catch: the constructor crashed, while the live timer kept pushing forever the mtime of a lock
    // nobody holds anymore. Now catch stops the heartbeat and returns the lock BEFORE exiting
    // by exception, so a "stuck" lock after a failed construction is impossible.
    try {
      // F3-3: atomic capture via O_EXCL — check-then-act allowed two processes to both decide
      // "no file" and silently overwrite a foreign PID. O_EXCL + fsync; takeover via atomic rename.
      this.acquireLock();
      // The heartbeat starts ONLY after a confirmed capture. In readOnly we do not hold the lock.
      if (this.holdsLock) { this.startLockHeartbeat(); this.registerProcessHooks(); }
// FIX-4: image selection at startup. The order is exactly this: main DB → <db>.pending →
      // <db>.prev → new database. Nothing is scanned and nothing is compared by time.
      // Before this, an unreadable/empty main file is freed for slot installation: an empty
      // file we delete (it has not a single byte of data, nothing to lose, and this is exactly the
      // case where unlink creates no loss window), a non-empty non-SQLite one goes to quarantine.
      //
      // D1: the main file EXISTS but is NOT READ — this is a different case, and it is handled FIRST.
      // Here there is NO unlink and NO quarantine: a file that could not be read must be neither
      // deleted (nothing to lose — we do not know what is in it) nor renamed to .corrupted.*
      // (rename on an unread file is not quarantine but a refusal or, on POSIX, substitution).
      // The empty database in memory remains functional (so the instance can be read and closed), but
      // writing into it is forbidden: mainImageUnreadable latches writeDbImage() AND promoteToWriter().
      const openedBuf = openDbImageAtStart(dbPath, SQL, this.readOnly, (w: string) => this.fenceCheck(w),
        (code: string, why: string) => { this.mainImageUnreadable = true; this.mainImageUnreadCode = code; this.mainImageUnreadWhy = why; });
      let mainReadFailed = false;
      if (openedBuf) this.db = new SQL.Database(openedBuf);
      else {
        if (this.mainImageUnreadable) {
          // FAIL CLOSED. Not a single destructive call: the existsSync check below is deliberately
          // skipped entirely, not "checked and found unsuitable" — re-reading the same
          // file to decide whether it can be deleted would be a check of truth
          // ("maybe this time it read?") instead of proof.
          // Diagnostics have already been emitted in openDbImageAtStart (db-slot:, unreadable) and will repeat
          // on the first write attempt (persistSync: unreadable-main …).
          // D4: we get here only when the main image READS but is unsuitable, or when
          // it is absent. The unreadable branch remained exactly the same — zero file calls.
        } else if (fs.existsSync(dbPath)) {
          // existsSync + readFileSync — a pair between which the file may disappear: a second
          // instance renamed it at this very moment to .corrupted.<ts> or into a slot. Previously
          // there was a bare readFileSync here, and the race crashed the constructor. Now ENOENT means
          // exactly what it means: no file, we work as with a new database.
          let buf: Buffer | null = null;
          let readCode = "";
          try { buf = fs.readFileSync(dbPath); } catch (e) { readCode = String((e as any)?.code || ""); buf = null; }
          if (buf === null) {
            // V1-2: a read failure is not "no file". Previously any failure (EACCES/EBUSY/EMFILE/EIO)
            // was treated as the file disappearing: quarantine/deletion/read-only branches were skipped,
            // an empty WRITABLE database was created, and migrate() saved it over the real file.
            // Now a non-ENOENT latches writing, like D1 in openDbImageAtStart, and migrate() below
            // does not run at all. ENOENT remains the normal "no new database".
            if (readCode !== "ENOENT") { this.mainImageUnreadable = true; this.mainImageUnreadCode = readCode; mainReadFailed = true; }
            diagLog("ctor: database file " + (readCode !== "ENOENT" ? "NOT READ (" + (readCode || "no code") + ") — writing latched" : "vanished between existsSync and read"));
          }
          else if (buf.length === 0) {
            // FENCE (path 2 of 6) + BAN FOR read-ONLY. A read-only instance has no right to touch
            // the database file: it does not own it.
            if (this.readOnly) { diagLog("ctor: db file is 0-byte; read-only instance leaves it alone"); }
            else if (this.fenceCheck("ctor:drop-empty-db")) { try { fs.unlinkSync(dbPath); } catch {} }
            else { diagLog("ctor: FENCE not passed — empty db file left as is"); }
          } else if (this.readOnly) { diagLog("ctor: db file is not SQLite; read-only instance leaves it alone"); }
          // FENCE (path 3 of 6): quarantine by rename is a destructive operation too.
          else if (this.fenceCheck("ctor:quarantine-corrupt-db")) { try { fs.renameSync(dbPath, dbPath + ".corrupted." + Date.now()); } catch {} }
          else { diagLog("ctor: FENCE not passed — unreadable db file left as is"); }
        }
        this.db = new SQL.Database();
      }
      try { this.db.run("PRAGMA busy_timeout = 5000"); } catch {}
    try { this.db.run("PRAGMA enable_load_extension = OFF"); } catch {}
      if (this.readOnly) diagLog("migrate: SKIP (read-only, foreign lock)");
      else if (mainReadFailed) {
        // V1-2 + tail of the previous wave: the main file EXISTS and is NOT READABLE. The mainImageUnreadable latch
        // forbids writing to disk, but NOT building the schema in memory: migrate() skips
        // the backup copy (mainImageUnreadable), and persistSync() at its end refuses
        // (writeDbImage), so nothing goes to disk. Without this the empty in-memory database
        // was left without a schema, and ANY read fell into "no such table". Without catch — like
        // the D1 branch above: on an empty in-memory database migrate() must not fail, and if it did,
        // that is an honest refusal, not a reason to silently continue without a schema.
        this.migrate();
      }
      else this.migrate();
    } catch (e) {
      // D3: the heartbeat is stopped FIRST, the lock is returned SECOND, and only then
      // does the exception go outward. The reverse order would leave a live timer pushing the mtime
      // of a lock that is already released.
      this.stopLockHeartbeat();
      this.unregisterProcessHooks();
      try { if (this.holdsLock && this.lockPath) releaseLockFile(this.lockPath, this.lockToken); } catch {}
      this.holdsLock = false;
      diagLog("ctor: FAILED (" + errMsg(e).slice(0, 100) + ") — heartbeat stopped, lock released");
      throw e;
    }
  }

  // C4(d): in read-only we warn once and block writing to disk.
  private skipReadOnly(where: string): boolean {
    if (!this.readOnly) return false;
    if (!this.lockWarned) { this.lockWarned = true; diagLog(where + ": SKIP (read-only, foreign lock)"); }
    return true;
  }

  // ══════════════════════════════════════════════════════════════════════════════════════
  // FENCE (LOCK-4). The ONLY check "the lock is still mine", placed IMMEDIATELY before
  // every destructive call. Six paths, all six closed:
  //   1) openDbImageAtStart(): rename(<db>.pending|.prev -> dbPath) — installation of a recovery
  //      slot over the main DB (a module function, the fence is injected as a parameter)
  //   2) constructor: unlink(dbPath) on an empty file
  //   3) constructor: rename(dbPath -> .corrupted.<ts>) on an unreadable file
  //   4) writeDbImage(): rename(<db> -> <db>.prev) — move the busy target aside into the slot
  //   5) close(): fsyncFileSync(this.dbPath) — opens the file "r+"
  //   6) dispose(): fsyncFileSync(getDbPath(directory)) — also "r+"
  //
  // D1 ADDED NOT A SINGLE PATH HERE: it removed destructive calls from the state
  // "the main file EXISTS but is NOT READ" (there is now neither unlink, nor quarantine, nor
  // slot installation) and added a ban on writing in writeDbImage(). The number six remains
  // six: fail-closed is a minus of destructive operations, not a plus.
  //
  // D4 ALSO ADDED NOT A SINGLE PATH, and this is verified literally: a new fs.* call in this
  // file did not appear at all. The number six remains six. D4 added only a READ and one
  // PRECONDITION to the already listed paths:
  //   * path 1 (slot installation) — there is still no installation with a valid main DB: the slot
  //     is read (openDbImageAtStart, D4 RULE 0.5), but not installed, so
  //     no renames were added;
  //   * path 4 (move the busy target aside into .prev) — now performed only if .prev is not
  //     occupied by a valid image (writeDbImage, slotIsParkable). A refusal returns the same shape
  //     { ok:false, error }, needsSave remains armed, the database file is untouched.
  // The fence before both is still in place and not shifted one bit: the latch stands AFTER it,
  // so that a fence refusal remains first in order and is diagnosed by the former message.
  //
  // ⚠️ HONEST WARNING, WITHOUT WHICH THE "ONE WRITER" INVARIANT WOULD BECOME FALSE AGAIN.
  // The fence is NOT MUTUAL EXCLUSION. It limits the violation window to the enumerated
  // paths and only them. Between the check and the most destructive call a window remains, during
  // which another instance may manage to steal the lock; in that window persistSync()
  // is still able to write a complete image over a foreign file. The real protection against two
  // writers is lock capture; the fence is a limiter of the area into which a violation leaks,
  // not a substitute for it. If a new destructive call to the DB file or the
  // lock is added, the fence must be placed before it in the same commit.
  // ══════════════════════════════════════════════════════════════════════════════════════
  private fenceCheck(where: string): boolean {
    if (this.readOnly || !this.holdsLock || !this.lockPath) return false;
    const rec = this.readLockRecord();
    if (rec && rec.pid === process.pid && rec.token === this.lockToken) return true;
    this.loseOwnership(where);
    return false;
  }
  // Losing ownership puts the instance into read-only and DISCARDS the unsaved image:
  // memory may hold a snapshot assembled BEFORE the theft, and writing it would roll back foreign commits.
  private loseOwnership(where: string): void {
    this.holdsLock = false;
    this.readOnly = true;
    this.needsSave = false;
    this.stopLockHeartbeat();
    diagLog("lock: FENCE LOST at " + where + " — the lock on disk is no longer ours, writing forbidden");
    try { console.warn("[memories-v8] lock ownership lost at " + where + " — read-only from here on"); } catch {}
  }
  /** Public access to the fence for dispose(), which lives in the factory closure, not in the class. */
  assertLockHeld(where: string): boolean { return this.fenceCheck(where); }

  // ── lock file read/format ───────────────────────────────────────────────────────
  private lockRecordText(): string {
    return String(process.pid) + " token=" + this.lockToken + " ts=" + String(Date.now());
  }
  private parseLockRecord(raw: string): { pid: number; token: string; ts: number; version: number } {
    const text = String(raw == null ? "" : raw).trim();
    if (!text) return { pid: 0, token: "", ts: 0, version: 0 };
    const m = /^(\d+)\s+token=([0-9a-f]{32})\s+ts=(\d+)\s*$/.exec(text);
    if (m) return { pid: parseInt(m[1], 10), token: m[2], ts: parseInt(m[3], 10), version: 1 };
    // Version 0: bare pid, what every old copy of the plugin writes.
    const p = parseInt(text, 10);
    if (Number.isFinite(p) && p > 0) return { pid: p, token: "", ts: 0, version: 0 };
    return { pid: 0, token: "", ts: 0, version: 0 };
  }
  private readLockRecord(): { pid: number; token: string; ts: number; version: number } | null {
    try { return this.parseLockRecord(fs.readFileSync(this.lockPath, "utf-8")); }
    catch { return null; }
  }
  // Synchronous pause without a child process: Atomics.wait on SharedArrayBuffer is the only
  // blocking sleep available in the plugin runtime.
  private sleepSync(ms: number): void {
    try { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms); } catch {}
  }
  // D8: a stat ERROR is NOT a "fresh lock". Previously isLockStale swallowed it and returned false,
  // that is, inability to check ownership looked like proof of ownership. Here
  // a stat error is returned to the caller as null, and it decides loudly, not silently.
  private lockAgeMs(): number | null {
    for (let i = 1; i <= 4; i++) {
      try { return Date.now() - fs.statSync(this.lockPath).mtimeMs; }
      catch (e) {
        diagLog("lock: stat FAILED attempt=" + i + "/4 " + errMsg(e).slice(0, 60));
        if (i < 4) this.sleepSync(250);
      }
    }
    return null;
  }
  private confirmOwnership(where: string): boolean {
    const rec = this.readLockRecord();
    if (rec && rec.pid === process.pid && rec.token === this.lockToken) return true;
    diagLog("lock: ownership read-back FAILED at " + where
      + " (onDisk=" + (rec ? "pid=" + rec.pid + " v" + rec.version + " token=" + (rec.token ? rec.token.slice(0, 8) : "<none>") : "<unreadable>") + ")");
    return false;
  }

  // ── capture ────────────────────────────────────────────────────────────────────────
  private acquireLock(): void {
    if (!this.lockToken) this.lockToken = crypto.randomBytes(16).toString("hex");
    const record = this.lockRecordText();
    try {
      try {
        const _fd = fs.openSync(this.lockPath, "wx");
        try { fs.writeSync(_fd, record); fs.fsyncSync(_fd); } finally { fs.closeSync(_fd); }
        this.holdsLock = true;
      } catch (_e) {
        if ((_e as any)?.code !== "EEXIST") throw _e;
        this.acquireExistingLock();
      }
    } catch (e) { diagLog("lock: warn " + errMsg(e).slice(0, 80)); }
    // D1: ownership is a CLAIM, not a fact, until the file says otherwise. Previously
    // holdsLock = true was set unconditionally, and a failed rename (ENOSPC, OneDrive,
    // antivirus holding the file) left the instance as "owner" of a foreign database: it wrote into it
    // persistSync (a full image over a foreign file), while its heartbeat pushed the mtime of the FOREIGN
    // lock, because of which the real owner never became stale. Now unconfirmed
    // ownership = readOnly, holdsLock = false and NOT A SINGLE utimes.
    if (this.holdsLock) {
      if (!this.confirmOwnership("acquire")) {
        this.holdsLock = false;
        this.readOnly = true;
        this.lockToken = "";
        diagLog("lock: ACQUIRE NOT CONFIRMED (read-back mismatch) → read-only, no utimes performed");
        try { console.warn("[memories-v8] lock acquire could not be confirmed — read-only mode"); } catch {}
      }
      return;
    }
    // D1 (the mirror side): the capture gave NOTHING — neither a lock nor a read-only verdict.
    // This was possible when takeover lost, but confirmOwnership was not called,
    // because holdsLock was already false. An instance that does not own the lock must be
    // readOnly: otherwise it runs migrate() and writes into a foreign database without rights to it.
    if (!this.readOnly) {
      this.readOnly = true;
      diagLog("lock: ACQUIRE FAILED (lock not installed) → read-only, writing forbidden");
      try { console.warn("[memories-v8] lock could not be acquired — read-only mode"); } catch {}
    }
  }
  private acquireExistingLock(): void {
    const graceMs = LOCK_TTL_MS * LOCK_TTL_TAKEOVER_FACTOR;
    let rec = this.readLockRecord();
    if (!rec || rec.pid <= 0) {
      // D4: between openSync(lockPath,"wx") and writeSync the file EXISTS and is EMPTY. A zero byte
      // is not proof of an orphan, it is proof of a race we might not have seen
      // for 100 ms. parseInt("") = NaN, and !!NaN = false, because of which all three branches under "pid &&"
      // were false and takeover happened past both checks. Therefore we re-read twice.
      for (let i = 1; i <= 2; i++) {
        this.sleepSync(50);
        const again = this.readLockRecord();
        if (again && again.pid > 0) { rec = again; diagLog("lock: lock became readable after " + i + " retry/retries"); break; }
      }
      if (!rec || rec.pid <= 0) {
        this.takeoverLock(rec ? rec.pid : 0, false, null, "invalid/0-byte lock (2 retries exhausted)");
        return;
      }
    }
    const pid = rec.pid;
    const mine = pid === process.pid;
    const alive = isPidAlive(pid);
    const age = this.lockAgeMs();                       // null ⇒ stat did not succeed even 4 times
    if (age === null) {
      // D8: an I/O error is NOT equal to "ownership proven" and NOT equal to "lock is fresh".
      // isLockStale() previously swallowed the stat error and returned false, that is, inability
      // to check looked like "just updated". After 4 failed attempts ownership
      // is unprovable, and we take the lock loudly, with an ERROR-level record in the diag.
      diagLog("lock: ERROR stat failed 4/4 on " + this.lockPath + " — ownership unprovable, takeover");
      this.takeoverLock(pid, alive, null, "stat failed 4/4 (ownership unprovable)");
      return;
    }
    const staleByTtl = age > graceMs;

    if (mine && rec.version === 1 && rec.token === this.lockToken) {
      // Reentrant: our pid AND our token — the same instance re-enters its own lock.
      // Updating mtime here is correct, the file is really ours.
      touchLock(this.lockPath);
      this.holdsLock = true;
      diagLog("lock: REENTRANT self-PID+self-token " + pid + " (double-attach ok, heartbeat touched)");
      return;
    }
    if (mine) {
      // D5 + D6: the pid is mine, the token is FOREIGN. Previously this state had no outcome: reentrant
      // forbidden (token is not ours), takeover forbidden (I am alive, age is small) — 15 minutes of read-only
      // with no way out. Justification of the unconditional takeover: a live process cannot legitimately own
      // a lock with a foreign token, because the token is unique per capture; "the previous life
      // of my pid" (pid reuse on Windows, a second instance in the same process) —
      // this is exactly the case where takeover is the right answer.
      this.takeoverLock(pid, alive, age, "own pid, foreign token (pid reuse / second instance in this process)");
      return;
    }
    if (alive && !staleByTtl) {
      this.readOnly = true;
      diagLog("lock: FOREIGN live PID " + pid + " holds " + this.lockPath + " → read-only mode");
      try { console.warn("[memories-v8] DB locked by live PID " + pid + " — read-only mode, persist/migrate disabled"); } catch {}
      try { if (this._toastFn) void this._toastFn("memories-v8", "DB is busy with process " + pid + " — read-only mode", "warning"); } catch {}
      return;
    }
    this.takeoverLock(pid, alive, age, alive ? "stuck-live PID (silent past 3x TTL)" : "dead PID");
  }
  private takeoverLock(priorPid: number, priorAlive: boolean, priorAgeMs: number | null, reason: string): void {
    const record = this.lockRecordText();
    // D1: the tmp name is UNPREDICTABLE + "wx". A name fully derived from the pid allowed a
    // pre-planted hardlink to zero a human MEMORY_*.md (writeFileSync "w" = O_TRUNC).
    // _tOwn=true only if WE created the tmp: finally does not delete a foreign/planted file.
    let _t = "", _tErr: unknown = null, _tOwn = false;
    for (let _attempt = 1; _attempt <= 3; _attempt++) {
      _t = this.lockPath + ".tmp." + process.pid + "." + crypto.randomBytes(8).toString("hex");
      try { fs.writeFileSync(_t, record, { flag: "wx" }); _tErr = null; _tOwn = true; break; }
      catch (e) { _tErr = e; if ((e as any)?.code !== "EEXIST") break; }
    }
    let installed = false;
    try {
      if (_tErr) throw _tErr;
      fsyncFileSync(_t);
      fs.renameSync(_t, this.lockPath);
      installed = true;
    } catch (e) {
      // D1: this catch no longer leads to holdsLock = true. Read-back will decide ownership.
      diagLog("lock: TAKEOVER INSTALL FAILED (" + errMsg(e).slice(0, 80) + ") — ownership not confirmed");
    } finally { try { if (_tOwn && fs.existsSync(_t)) fs.unlinkSync(_t); } catch {} }
    if (installed) {
      this.holdsLock = true;
      diagLog("lock: TAKEOVER " + reason + " — prior pid=" + priorPid + " alive=" + priorAlive
        + " ageMs=" + priorAgeMs + "; grace=" + (LOCK_TTL_MS * LOCK_TTL_TAKEOVER_FACTOR)
        + " ms (3x TTL=" + LOCK_TTL_TAKEOVER_FACTOR + "x" + LOCK_TTL_MS + ")");
    }
  }

  // ── process exit ─────────────────────────────────────────────────────────────
  // D3: an orphaned heartbeat pushed mtime forever, so the lock never aged and all
  // subsequent instances remained read-only until the end of the process's life. Releasing the lock on
  // exit/SIGINT/SIGTERM makes "sticking" after a normal termination impossible.
  private registerProcessHooks(): void {
    if (this.procHooks.length) return;
    const release = (): void => {
      this.stopLockHeartbeat();
      try { if (this.holdsLock && this.lockPath) releaseLockFile(this.lockPath, this.lockToken); } catch {}
      this.holdsLock = false;
    };
    const onExit = (): void => { release(); };
    const onSignal = (sig: string) => (): void => { diagLog("lock: " + sig + " — releasing the lock"); release(); };
    this.procHooks.push(["exit", onExit]);
    this.procHooks.push(["SIGINT", onSignal("SIGINT")]);
    this.procHooks.push(["SIGTERM", onSignal("SIGTERM")]);
    for (const pair of this.procHooks) { try { process.on(pair[0], pair[1] as any); } catch {} }
  }
  private unregisterProcessHooks(): void {
    for (const pair of this.procHooks) {
      try { if (typeof process.off === "function") process.off(pair[0], pair[1] as any); else process.removeListener(pair[0], pair[1] as any); } catch {}
    }
    this.procHooks = [];
  }

  // ── lazy promotion from read-only ─────────────────────────────────────────────────
  // Promotion is ALLOWED, but only with a FULL reload of the database from disk. The image in memory
  // of a read-only instance was taken BEFORE the real owner released the lock, and writing this
  // image would roll back its commits. Without a reload promotion is forbidden entirely.
  // migrate() is mandatory: without it the first write to a legacy DB throws, the error is swallowed,
  // and save happily "successfully" writes nothing.
  private promoteToWriter(reason: string): boolean {
    // D1: this method is the ONLY path returning the instance to writer mode after losing
    // the lock, so the "main image not read" latch must close it too: the reload
    // inside re-reads the file, and on a repeated refusal returns an empty database and true. Not a single
    // diagLog call is here deliberately — the diagLog call census is pinned in
    // verify-diag-allowlist.test.ts (D2), and the reason has already been emitted in openDbImageAtStart.
    if (this.mainImageUnreadable) return false;
    if (!this.readOnly) return true;
    diagLog("lock: promote-to-writer attempt (" + reason + ")");
    this.lockWarned = false;
    this.holdsLock = false;
    this.acquireLock();
    // V1-1: the main image is read and validated BEFORE closing the current database and BEFORE migrate().
    // Previously a read failure (EACCES/EBUSY/EMFILE/EIO) was swallowed, an empty writable database was created,
    // migrate() appended the schema to it and on the final persistSync() replaced the real file.
    // Now an unreadable file latches writing (as in the constructor), and a corrupted header
    // is rejected by SQLite arithmetic: no file is touched, and migrate() does not
    // run. An empty database is created ONLY on ENOENT — there is nothing to lose there.
    let reloadBuf: Buffer | null = null;
    let refuseWhy = "";
    if (!this.holdsLock) refuseWhy = "lock is still foreign";
    else {
      let readCode = "";
      // V1-1: reading the main image is RETRIED on transient failures (EBUSY/EACCES/EPERM/
      // EMFILE/ENFILE/EIO) — exactly as in readDbImageSlot. Previously one transient error
      // (antivirus, OneDrive, a busy file) latched the instance into read-only forever, and all
      // commands until restart silently answered persist-failed. The latch is set ONLY after
      // attempts are exhausted; ENOENT and permanent codes are not retried (a retry would give the same outcome).
      for (let attempt = 1; attempt <= DB_READ_ATTEMPTS; attempt++) {
        try { reloadBuf = fs.readFileSync(this.dbPath); readCode = ""; break; }
        catch (e) {
          readCode = String((e as any)?.code || "");
          reloadBuf = null;
          if (readCode === "ENOENT" || DB_TRANSIENT_READ_CODES.indexOf(readCode) < 0 || attempt >= DB_READ_ATTEMPTS) break;
          sleepSyncMs(DB_READ_RETRY_DELAY_MS[Math.min(attempt, DB_READ_RETRY_DELAY_MS.length - 1)] || 0);
        }
      }
      if (reloadBuf === null && readCode !== "ENOENT") {
        this.mainImageUnreadable = true;
        this.mainImageUnreadCode = readCode;
        refuseWhy = "main image NOT READ (" + (readCode || "no code") + ")";
      } else if (reloadBuf !== null) {
        const ar = sqliteHeaderArithmetic(reloadBuf);
        if (!ar || reloadBuf.length !== ar.pageCount * ar.pageSize) refuseWhy = "main image header failed SQLite arithmetic";
      }
    }
    if (refuseWhy) {
      if (this.holdsLock) {
        this.holdsLock = false;
        try { if (this.lockPath) releaseLockFile(this.lockPath, this.lockToken); } catch {}
      }
      diagLog("lock: promote refused — " + refuseWhy);
      return false;
    }
    this.readOnly = false;
    try {
      try { this.db.close(); } catch {}
      this.needsSave = false;
      this.db = reloadBuf ? new this.SQL.Database(reloadBuf) : new this.SQL.Database();
      try { this.db.run("PRAGMA busy_timeout = 5000"); } catch {}
      try { this.db.run("PRAGMA enable_load_extension = OFF"); } catch {}
      this.migrate();
      this.startLockHeartbeat();
      this.registerProcessHooks();
      diagLog("lock: promoted to writer (" + reason + ") — DB reloaded from disk, migrate() completed");
      return true;
    } catch (e) {
      diagLog("lock: promotion FAILED (" + errMsg(e).slice(0, 80) + ") → returning to read-only");
      this.stopLockHeartbeat();
      this.unregisterProcessHooks();
      this.holdsLock = false;
      this.readOnly = true;
      this.needsSave = false;
      try { if (this.lockPath) releaseLockFile(this.lockPath, this.lockToken); } catch {}
      return false;
    }
  }


  // ---- FIX-2: lock heartbeat ----
  // The tick is a no-op in two cases: we do NOT hold the lock (then utimes would touch a foreign file) and we
  // are in readOnly (then the lock belongs to another instance by construction). Both conditions
  // are checked on every tick, not only at start: the lock could have been given away between ticks.
  // D3: the tick ASKS THE FILE, not trusting the remembered holdsLock. Previously an orphaned
  // heartbeat updated the mtime of a foreign lock forever, the lock never aged, and all subsequent
  // instances sat in read-only until the end of the process's life. A fence failure stops the timer.
  private lockHeartbeatTick(): void {
    if (this.readOnly || !this.holdsLock || !this.lockPath) return;
    if (!this.fenceCheck("heartbeat")) return;
    touchLock(this.lockPath);
  }
  private startLockHeartbeat(): void {
    if (this.lockTimer) return;
    const lp = this.lockPath;
    this.lockTimer = setInterval(() => { try { this.lockHeartbeatTick(); } catch {} }, LOCK_HEARTBEAT_MS);
    // unref(): the heartbeat must not keep the process alive. Without this the MemDB constructor
    // would leave Node/Bun alive after the plugin finishes its work.
    try { (this.lockTimer as any)?.unref?.(); } catch {}
    diagLog("lock: heartbeat started every " + LOCK_HEARTBEAT_MS + "ms (unref'd) on " + lp.slice(-40));
  }
  private stopLockHeartbeat(): void {
    if (!this.lockTimer) return;
    try { clearInterval(this.lockTimer); } catch {}
    this.lockTimer = null;
  }

  // E0: the ONLY write gateway. Only it gives the right to ✅.
  // Checks readOnly/lock → performs the operation in BEGIN IMMEDIATE → persistSync().
  // File operations (only the .json dump) are performed by the caller ONLY with ok=true (E1).
  // Direct db.transaction+db.persistSync outside withWrite are forbidden (except migrate/close/dispose).
  isReadOnly(): boolean { return this.readOnly; }
  // ---- E7 (owner decision): observation and inference of the flag, not forced setting. ----
  // isDirty() is the only observation cmdDelete makes BEFORE deletion. It is needed to
  // infer the flag state FROM FACT after a rollback, not to assign it: a full rollback returns
  // memory to the state BEFORE deletion, and whether it matched the disk before that is exactly the answer.
  isDirty(): boolean { return this.needsSave; }
  // Called ONLY after the deletion has already been returned to memory entirely. The argument is
  // the isDirty() observation before the deletion, so "memory matches disk again" is inferred from
  // the comparison, not declared. If there were other unsaved changes before the deletion, the rollback
  // of the deletion does not cancel them, and the flag legitimately remains armed.
  markRollbackComplete(dirtyBeforeDelete: boolean): void { this.needsSave = dirtyBeforeDelete; }
  /** Observable sign of lock ownership — used by two-process race tests. */
  isLockOwner(): boolean { return this.holdsLock && !this.readOnly; }
  /**
   * E (v9.4). THE SIGN "THE DATABASE LIVES ONLY IN MEMORY". Not the same as readOnly: the lock is ours, and we
   * execute any SELECTs — the image simply cannot physically go to disk, because the database
   * file exists and is not read. This state must not be substituted with read-only: read-only means
   * "the database is held by a FOREIGN owner, nothing is done here", whereas here the tab works with an empty
   * database in memory and must honestly say that its work is not saved.
   */
  isMemoryOnly(): boolean { return this.mainImageUnreadable; }
  /** Warning text for the outside. Must name the CAUSE, not "maybe it was not saved". */
  memoryOnlyNote(): string {
    const codeTxt = this.mainImageUnreadCode || "no code";
    return "⚠️ DB ONLY IN MEMORY (file read refused: " + codeTxt + "). Writing is blocked:"
      + " the image cannot go to disk, everything you see below is NOT saved and will be lost"
      + " on exit. Remove the cause (antivirus / OneDrive / busy file) and restart opencode.";
  }
  withWrite(label: string, fn: () => void): { ok: boolean; error?: string } {
    // E (v9.4). A WRITE THAT HAS NOWHERE TO GO MUST NOT BEGIN. The "image not read" latch
    // means the image can NEVER go to disk: writeDbImage will refuse at the very
    // beginning. But it does not prevent the transaction from honestly running in memory — that is, data
    // substitution happened, a refusal went outward, and memory kept a database that does not exist
    // on disk. Exactly this turned the refusal into a lie: `sql` and `state` read from this memory and
    // showed rows that exist in no file. A refusal BEFORE the transaction makes
    // the state unambiguous: either the write happened on disk, or memory was not changed.
    // The error string is exactly "persist-failed", because saveCurrentSessionInner distinguishes
    // persist-failed and "nothing to save" by strict equality, and cmdDelete on this distinction
    // aborts the deletion BEFORE any mutations.
    if (this.mainImageUnreadable) {
      diagLog(label + ": BLOCKED main-image-unreadable (" + (this.mainImageUnreadCode || "no code")
        + ") → transaction NOT started, memory NOT changed, ✅ forbidden");
      return { ok: false, error: "persist-failed" };
    }
    // Lazy promotion from read-only — only with a full reload of the DB (see promoteToWriter).
    if (this.readOnly) this.promoteToWriter(label);
    if (this.skipReadOnly(label + ": BLOCKED (read-only)")) {
      diagLog(label + ": BLOCKED read-only → ✅ forbidden, file operations skipped");
      return { ok: false, error: "read-only: DB is busy (foreign lock), writing forbidden" };
    }
    // FENCE before the mutation itself. readOnly here is already false, so past ownership is still
    // claimed — but the lock could have been taken away since then (theft after 15 minutes, or manual
    // substitution of the lock file). Without this check the former owner came back to life, withWrite passed, and
    // persistSync overwrote a foreign file with an image assembled BEFORE the theft. Irreversible.
    if (!this.fenceCheck(label + ":withWrite")) {
      diagLog(label + ": FENCE LOST → ✅ forbidden, file operations skipped");
      return { ok: false, error: "lock-lost: lock ownership lost, writing forbidden" };
    }
    // V1-4: an image that did not reach disk with the previous write must go out BEFORE a new transaction.
    // A transaction is committed in memory before persistSync(), so on a write failure the changes
    // stay in memory with needsSave raised; the next command previously mixed its own
    // changes with them and published BOTH sets as one image, even though the previous command had
    // already returned a failure. Re-writing the SAME image is safe (this is the E7 contract);
    // if it fails again, the new transaction does not start at all.
    if (this.needsSave && !this.persistSync()) {
      diagLog(label + ": PRE-PERSIST FAILED → new transaction not started, memory unchanged");
      return { ok: false, error: "persist-failed" };
    }
    try {
      this.transaction(fn);
    } catch (e) {
      diagLog(label + ": TX FAIL " + errMsg(e).slice(0, 120));
      return { ok: false, error: errMsg(e).slice(0, 150) };
    }
    const persisted = this.persistSync();
    if (!persisted) {
      diagLog(label + ": persist FAILED → ✅ forbidden, file operations skipped");
      return { ok: false, error: "persist-failed" };
    }
    return { ok: true };
  }

  countOrNull(table: string): number | null {
    try {
      const r = this.getRaw<Row>("SELECT COUNT(*) AS c FROM " + table);
      const v = Number((r as any)?.c);
      return Number.isFinite(v) ? v : null;
    } catch { return null; }
  }

  runRaw(sql: string, params: unknown[] = []): { changes: number; lastInsertRowid: number } {
    const stmt = this.db.prepare(sql);
    try { stmt.bind(params as any); stmt.run(); } finally { stmt.free(); }
    const ch = this.getRaw<Row>("SELECT changes() as c")?.c ?? 0;
    const lid = this.getRaw<Row>("SELECT last_insert_rowid() as id")?.id ?? 0;
    const isDDL = /^\s*(CREATE|ALTER|DROP|PRAGMA)\b/i.test(sql);
    if (isDDL || Number(ch) > 0) this.needsSave = true;
    return { changes: Number(ch), lastInsertRowid: Number(lid) };
  }
  getRaw<T = Row>(sql: string, params: unknown[] = []): T | undefined {
    const stmt = this.db.prepare(sql);
    try { stmt.bind(params as any); if (stmt.step()) return stmt.getAsObject() as T; return undefined; }
    finally { stmt.free(); }
  }
  allRaw<T = Row>(sql: string, params: unknown[] = []): T[] {
    const stmt = this.db.prepare(sql);
    try { stmt.bind(params as any); const out: T[] = []; while (stmt.step()) out.push(stmt.getAsObject() as T); return out; }
    finally { stmt.free(); }
  }
  transaction(fn: () => void): void {
    this.db.exec("BEGIN IMMEDIATE");
    try { fn(); this.db.exec("COMMIT"); }
    catch (e) { try { this.db.exec("ROLLBACK"); } catch {} throw e; }
  }
  /**
   * FIX-4: the ONLY write path of the database file. One image — one path, and on any error
   * branch either a valid database file remains in place, or the whole image ends up in
   * <db>.pending. The "no database" state does not arise ANYWHERE.
   *
   * STEPS (numbered as in the owner decision):
   *   1. write the image to a temporary file next to it, exclusively ("wx") and with a random suffix;
   *      fsync the file;
   *   2. rename the temporary file to <db>.pending. Failed — we stay in the temporary file
   *      and go on from it, the slot name is not lost, only the optimization is lost;
   *   3. rename(source, <db>). Success → delete <db>.prev → done;
   *   4. EPERM/EEXIST/EACCES (target held) → rename(<db>, <db>.prev) INSTEAD of deletion. If
   *      .prev is busy — STOP and return an error. <db> is NEVER deleted;
   *   5. rename(source, <db>) once more. Success → delete <db>.prev;
   *   6. failed and .prev exists → rollback rename(<db>.prev, <db>), return an error;
   *   7. in finally the image is NOT deleted: if it remained in the temporary file, it must be
   *      renamed to <db>.pending, not destroyed. Only an explicitly garbage
   *      zero-length file may be deleted.
   *
   * STEP 4 relies on the asymmetry of the Windows matrix, measured on a live database: rename ONTO
   * a busy target gives EPERM 30/30, while rename FROM a busy source into a free target is OK.
   * Therefore a busy target can be moved aside into the slot without destroying it, and a new one put in its
   * place by two atomic renames.
   *
   * D4: STEPS 2, 4 and 7 RENAME into the slot name, and the slot name is not "free space" but
   * an address where a FOREIGN valid image may lie: a failed installation leaves there
   * the newest complete database image. Therefore before each of the three renames the slot is FIRST
   * read and checked (slotIsParkable), and if something that can still be
   * recovered lies there, the point refuses instead of overwriting it. Not a single new
   * destructive call appears: the same renames, the same fences, only
   * a READ is added. The cost in the normal case is one failed readFileSync of a missing slot
   * (validateDbImage is not called, there is no file); the full check is paid only when the slot
   * is really occupied by something, that is, after a failed installation.
   */
  private writeDbImage(data: Uint8Array): { ok: boolean; error: string; slot?: string; slotSha?: string } {
    // D1: THE LAST LINE, and it stands BEFORE creating the temporary file. The image on disk was not
    // read ⇒ we do not know what lies at this path, and an unconditional rename(source, dbPath)
    // would destroy the only copy, and the "move the target into .prev" branch would not save us here:
    // it would appear AFTER the substitution. The refusal returns the existing shape { ok:false, error },
    // so the callers' contract does not change: persistSync() leaves needsSave armed and
    // returns false, withWrite() gives "persist-failed", the database file is untouched.
    // Diagnostics: persistSync: prints r.error (an already existing call, we do not extend the allowlist).
    if (this.mainImageUnreadable) {
      return { ok: false, error: "unreadable-main: the main DB image was not read (" + (this.mainImageUnreadCode || "no code") + "), writing to disk forbidden — file NOT touched" };
    }
    const pendingPath = this.dbPath + DB_PENDING_SUFFIX;
    const prevPath = this.dbPath + DB_PREV_SUFFIX;
    // D4: SLOT LATCH. The only place in the file where it is decided whether the slot name may be occupied,
    // and the only read added by D4. All four states of readDbImageSlot are interpreted
    // this way and not otherwise:
    //   absent     — no file: nothing to occupy, the normal case, parking proceeds as before;
    //   invalid    — the validator has ALREADY proven this is not an image of this DB (or the file is zero length):
    //                 nothing to recover, therefore nothing to overwrite;
    //   ok         — a complete valid image that nobody installed: this is the newest image
    //                 of the database we have at all, and the current image in memory is NOT obliged
    //                 to contain its messages (see openDbImageAtStart, D4 RULE 0.5);
    //   unreadable — we CANNOT prove this is not an image (lesson of D1: a read refusal is indistinguishable
    //                 from "no file"), therefore a refusal is mandatory here too.
    // A refusal does NOT turn the write into a failure: parking is simply not performed, the source
    // remains the temporary file, and the image goes to disk by steps 3/5 anyway. Diagnostics ride in
    // the existing parking line — the diagLog call census (D2) is not extended.
    const slotIsParkable = (p: string): boolean => {
      const occ = readDbImageSlot(p, this.SQL);
      return occ.state === "absent" || occ.state === "invalid";
    };
    // D1: the tmp name is UNPREDICTABLE (crypto.randomBytes) + EXCLUSIVE creation ("wx").
    // Otherwise a pre-planted hardlink/symlink to <dbFile>.tmp shares the inode with a human
    // MEMORY_*.md, and writeFileSync with the "w" flag (O_TRUNC) zeroed its content.
    let tmp = "", _writeErr: unknown = null;
    for (let _attempt = 1; _attempt <= 3; _attempt++) {
      tmp = this.dbPath + ".tmp." + crypto.randomBytes(8).toString("hex");
      try { fs.writeFileSync(tmp, Buffer.from(data), { flag: "wx" }); _writeErr = null; break; }
      catch (e) {
        _writeErr = e;
        // V1-8: on a non-EEXIST failure the file was created by US ("wx") but is incomplete (ENOSPC etc.), and
        // nobody else will list `.tmp.*` any more — remove it here, otherwise it stays forever.
        // EEXIST means a foreign file: do not touch it, but try ANOTHER random name —
        // otherwise an unconditional break made the three-attempt loop dead.
        if ((e as any)?.code === "EEXIST") continue;
        try { fs.unlinkSync(tmp); } catch {}
        break;
      }
    }
    if (_writeErr) return { ok: false, error: "tmp-write " + errMsg(_writeErr as Error).slice(0, 60) };
    // V1-8: fsync sits BEFORE the try/finally below, so previously its failure (ENOSPC/EIO/EPERM) exited
    // the function past the finally with cleanup and left the temp file we created forever.
    // Now an incomplete/unconfirmed image is deleted, and the failure is returned in the usual form:
    // the caller's needsSave stays raised, and a repeated write will create the file anew.
    try { fsyncFileSync(tmp); }
    catch (e) {
      try { fs.unlinkSync(tmp); } catch {}
      return { ok: false, error: "tmp-fsync " + errMsg(e).slice(0, 60) };
    }
    // F6. THE WRITE OUTCOME IS HOISTED INTO A VARIABLE. The reason is structural, not cosmetic: step 7
    // lives in finally, and finally runs AFTER the return value is computed, and
    // it cannot amend it — `return { … }` has already fixed the object. Previously step 7 could
    // only silently write diagnostics, and this was acceptable exactly because the outcome always
    // meant the same thing: "database untouched". F6 added a CONSEQUENCE to this path (the image
    // moves to <db>.recover.<ts>), and the refusal message must see it, otherwise the operator
    // would read "image left in the temporary file" in the diag log and "persist-failed" in the reply, and
    // would not know that a new, NAMED file appeared on disk. The outcome became a variable —
    // it is returned at the single point at the end, already after finally.
    let outcome: { ok: boolean; error: string; slot?: string; slotSha?: string } = { ok: true, error: "" };
    let strandedImage = "";
    // V1-5: where OUR image was left on failure (".pending" or ".recover.<ts>"). The provenance
    // is known only here, so the address is returned to the caller together with the failure.
    let ourSlot = "";
    // STEP 2: parking into <db>.pending. Exactly it makes the freshest image addressable BEFORE
    // the substitution: a crash between step 2 and step 3 leaves a valid image on disk under
    // a deterministic name, and the next startup will find it.
    let source = tmp;
    if (this.fenceCheck("writeDbImage:park")) {
      try {
        // D4: the slot is occupied by a valid image → parking refused, the image will go from the temporary file.
        // Previously an unconditional rename stood here, and exactly it destroyed the newest complete image
        // of the database left in the slot after a failed installation.
        if (!slotIsParkable(pendingPath)) { const busy: any = new Error("slot is occupied by a valid image"); busy.code = "SLOT_BUSY"; throw busy; }
        fs.renameSync(tmp, pendingPath); source = pendingPath; ourSlot = pendingPath;
      }
      catch (e) { diagLog("db-write: parking into .pending failed (" + String((e as any)?.code || "") + ") — going on from the temporary file"); }
    } else {
      diagLog("db-write: FENCE not passed on parking — the image stays in the temporary file");
    }
    // STEPS 3-6. try/finally, not "return in every branch": the only reason is F6, which
    // needs to append the name of the stranded image to the already computed outcome (see `outcome` above).
    // That is exactly WHY there is NOT A SINGLE `return` inside try: `return` computes the value and exits
    // the function, while the appending code lives AFTER finally and on an early exit simply would not run
    // (which is what happened in the first version of this fix: the "retry EPERM" refusal went out without
    // stranded-image=, and the test rightly turned red). Steps 3-6 are moved into a separate expression,
    // whose result is put into outcome, — this way all paths converge to one return.
    try {
      outcome = ((): { ok: boolean; error: string } => {
      // C (v9.4). TWO OBSERVATIONS without which the .prev name cannot be released non-blindly:
      //   parkedPrev       — the slot was occupied by OURSELVES (step 4), that is, it holds an image that we
      //                      overwrote ourselves: it lost its meaning together with the substitution;
      //   prevPreexisting  — the slot was occupied BEFORE this write, that is, it holds a FOREIGN leftover
      //                      about which we know nothing (lesson of D1: absence of proof is
      //                      not proof of absence).
      // The observation is taken ONCE, before step 2, and this is the only read added by v9.4 to
      // the writer: not a single new destructive call, not a single new line of diag logic.
      let parkedPrev = false;
      let prevPreexisting = false;
      try { prevPreexisting = fs.existsSync(prevPath); } catch { prevPreexisting = false; }
      // STEP 3. Unconditional unlink(target) BEFORE rename is FORBIDDEN: exactly it creates the window
      // in which the database file is absent while a valid image lies nearby. On a normal launch of a second
      // instance into this window, an empty database is created, and the first save overwrites everything.
      try { fs.renameSync(source, this.dbPath); ourSlot = ""; }
      catch (e) {
        const rc = String((e as any)?.code || "");
          if (DB_TARGET_BUSY_CODES.indexOf(rc) < 0) return { ok: false, error: "rename " + rc };
        // STEP 4: the target is busy specifically as a file. We move it aside into the slot INSTEAD of deleting.
        diagLog("db-write: rename " + rc + " (target held) → moving aside to .prev and retrying");
          if (!this.fenceCheck("writeDbImage:repark")) return { ok: false, error: "fence repark" };
// STEP 4. Move the busy target aside into the slot. At the same time REMEMBER that we occupied the slot ourselves: only
    // in this case may the .prev name be released unconditionally (see the end of steps 3-6).
    try {
      // D4: the same latch on .prev, and here it implements the ALREADY WRITTEN contract of step 4
      // ("if .prev is busy — STOP and return an error"), which until now triggered only
      // on a system call refusal: a rename over a valid foreign .prev was silently
      // destroyed. Now "busy" is exactly "there is a valid image there".
      if (!slotIsParkable(prevPath)) { const busy: any = new Error("slot .prev is occupied by a valid image"); busy.code = "SLOT_BUSY"; throw busy; }
      fs.renameSync(this.dbPath, prevPath);
      parkedPrev = true;
    }
          catch (e2) { return { ok: false, error: "repark " + String((e2 as any)?.code || "") }; }
        // STEP 5.
        try { fs.renameSync(source, this.dbPath); ourSlot = ""; }
        catch (e3) {
          // STEP 6: rollback. Returning .prev into place is performed OUTSIDE the fence and MUST be
          // performed always: it is restoration of what we have just moved aside, not a write into
          // a foreign file. A fence refusal here would mean "leave the database without a file at all".
          try { fs.renameSync(prevPath, this.dbPath); }
          catch (e4) { diagLog("db-write: ROLLBACK FAILED (" + String((e4 as any)?.code || "") + ") — image left in " + path.basename(prevPath)); }
          return { ok: false, error: "retry " + String((e3 as any)?.code || "") };
        }
      }
// C (v9.4). The .prev name is RELEASED NOT BLINDLY. The former line was unconditional:
      //   try { if (fs.existsSync(prevPath)) fs.unlinkSync(prevPath); } catch {}
      // and ".prev is no longer needed" here is true for exactly ONE case — when the TARGET was just
      // moved aside into the slot, that is, the image we overwrote (step 4, parkedPrev).
      // The step 3 branch (the target was free, the substitution succeeded on the first try) also triggers
      // regularly — and there .prev may hold a FOREIGN image left from an earlier
      // failed write: it was not overwritten by us, we know nothing about it, and deleting
      // it here is data loss, the only path to which opened past any
      // check. This is exactly the place the audit found in v9.3 too: the `slotIsParkable` latch stood at
      // all three places WHERE THE NAME IS OCCUPIED, and at not one place where the name IS RELEASED.
      // The release condition is exactly what allows releasing safely:
      //   * the slot was occupied by ourselves (step 4) — it holds our own overwritten image;
      //   * the slot did not exist before this write (prevPreexisting === false) — so it appeared
      //     just now and only from us, and there is nothing to delete but our own.
      // Everything else (a foreign leftover) STAYS on disk and will be picked up by openDbImageAtStart —
      // that is, fail-closed in both directions: the slot name is not occupied blindly (D4) and not
      // released blindly (C). Not a single new destructive call and not a single new
      // line of diag logic: the diagLog call census is pinned (D2: db-write = 9), and the refusal
      // is already reported by the existing parking line.
        try { if (fs.existsSync(prevPath) && (parkedPrev || !prevPreexisting)) fs.unlinkSync(prevPath); } catch (e) { diagLog("db-write: .prev not deleted " + errMsg(e).slice(0, 40)); }
        return { ok: true, error: "" };
      })();
    } finally {
      // STEP 7. In finally the image is NOT destroyed. If it still lies in the temporary file
      // (parking failed), it must end up in <db>.pending — destroying a whole image
      // here would mean exactly the loss this whole path was written for.
      if (fs.existsSync(tmp)) {
        let size = -1;
        try { size = fs.statSync(tmp).size; } catch (e) { size = -1; }
        if (size === 0) {
          // An explicitly garbage file: zero bytes, no data in it, deleting is allowed and needed, otherwise it
          // piles up in the folder. The only permitted deletion on this path.
          try { fs.unlinkSync(tmp); } catch (e) { diagLog("db-write: zero-length temporary file not deleted " + errMsg(e).slice(0, 40)); }
        } else {
          try {
            // D4: the rescue in finally must obey the same latch. Otherwise this second —
            // by the number of accesses to the .pending name — parking call would become exactly that
            // unconditional overwrite which D4 removes from step 2.
            if (!slotIsParkable(pendingPath)) { const busy: any = new Error("slot is occupied by a valid image"); busy.code = "SLOT_BUSY"; throw busy; }
            fs.renameSync(tmp, pendingPath); ourSlot = pendingPath; diagLog("db-write: image saved to .pending after a failed swap");
          }
            catch (e) {
              // F6. DOUBLE REFUSAL — the most expensive scenario of this path: the image is valid and complete,
              // parking into .pending is impossible (the slot is occupied by a foreign instance or a foreign file), and
              // until this moment it lay in `<db>.tmp.<16 hex>` — a name that can neither
              // be found by directory listing nor restored from a snapshot. Direct data loss:
              // the image exists, but the operator does not know about it, and no next startup will
              // see it. Therefore it GETS AN ADDRESS — the deterministic name `<db>.recover.<ts>`,
              // which is enumerated, checked by the same validator and picked up by the next
              // startup (newestValidRecoverSlot). This is not "one more copy just in case":
              // it is publication of what would otherwise be lost irrevocably.
              const recoverPath = this.dbPath + DB_RECOVER_PREFIX + Date.now();
              try {
                fs.renameSync(tmp, recoverPath);
                strandedImage = path.basename(recoverPath);
                // R1: we do not hand the selected slot to cleanup (see pruneDbSidecars).
                pruneDbSidecars(this.dbPath, DB_RECOVER_PREFIX, DB_SIDECAR_KEEP, recoverPath);
                diagLog("db-write: image saved to .recover after a failed parking — stranded-image=" + strandedImage);
                ourSlot = recoverPath;
              }
              catch (e2) {
                // A refusal here too means the image has NO name, and we must not lie about it:
                // the message carries the actual name under which the file lies on disk now.
                strandedImage = path.basename(tmp);
                diagLog("db-write: image left in the temporary file " + strandedImage + " (rename to .pending and to .recover failed: " + String((e as any)?.code || "") + "/" + String((e2 as any)?.code || "") + ")");
              }
            }
        }
      }
    }
      // F6: the single return point after step 7. The refusal message is amended AFTER
      // finally — hence below, and not in every `return`: finally cannot change the already
      // computed return value, and the only way to see the name of the
      // stranded image in the refusal is to append it in one place. The name rides as a SEPARATE TOKEN
      // `stranded-image=<basename>`: the label is chosen so that a grep over the diag log finds the line
      // regardless of the Russian wording around it.
      if (strandedImage !== "") outcome.error = outcome.error + " stranded-image=" + strandedImage;
      // V1-5: on failure, report where our image was left so the caller can resolve it.
      // Together with the address, the SHA-256 of the EXACT written image is saved: before deleting the slot
      // the caller must prove that our image lies there, not a foreign one (see cmdDelete).
      if (!outcome.ok && ourSlot !== "") {
        outcome.slot = ourSlot;
        try { outcome.slotSha = crypto.createHash("sha256").update(Buffer.from(data)).digest("hex"); } catch (e) { outcome.slotSha = ""; }
      }
      return outcome;
  }
  persistSync(): boolean {
    // V1-5: the slot address belongs to ONE write attempt and does not outlive it.
    this.lastPersistSlot = "";
    this.lastPersistSlotSha = "";
    if (!this.needsSave) return true;
    if (this.skipReadOnly("persistSync")) return false;
    // FENCE: the last line before writing the full image over the DB file. persistSync
    // is called not only from withWrite but also from flush()/close(), so the check stands
    // here, and not only at the write gateway.
    if (!this.fenceCheck("persistSync")) {
      diagLog("persistSync: FENCE LOST → image NOT written, database file untouched");
      return false;
    }
    try {
      const r = this.writeDbImage(this.db.export());
      try { fsyncDirSync(path.dirname(this.dbPath)); } catch {}
      if (!r.ok) {
        // The error does NOT mean "data is gone". The database file is either untouched at all, or the image
        // lies in <db>.pending and will be picked up by the next startup.
        // E7 (owner decision): needsSave is NOT reset here. A previous fix of this place
        // zeroed the flag so that a failed deletion would not be written later. But zeroing the flag is
        // not a rollback of the deletion, merely a ban on retrying, and a retry here is
        // part of the contract: a temporary write failure (EPERM on Windows) must be retried, otherwise
        // the image stays in .pending forever and the data never reaches the disk. The original defect E7
        // does not lie here at all — it is that the DELETION itself remained armed in memory.
        // cmdDelete closes it: on a persist refusal it returns the deleted rows to memory
        // the same way it deleted them, and memory matches disk again. Therefore the flag
        // remains armed EXACTLY as long as memory really diverges from disk.
        diagLog("persistSync: " + r.error + " — database file not destroyed, image in .pending");
        this.lastPersistReason = r.error;
        this.lastPersistSlot = String(r.slot || "");
        this.lastPersistSlotSha = String(r.slotSha || "");
        return false;
      }
      this.needsSave = false;
      this.lastPersistReason = "";
      return true;
    } catch (e) {
      // The same contract as the `!r.ok` branch above: an exception means the image did NOT reach
      // the disk, so needsSave must remain armed. Previously catch zeroed the flag, and
      // this was a silent loss: after an export/write failure no retry was made anymore
      // (persistSync started with `if (!this.needsSave) return true`), the unsaved
      // image remained in .pending forever, and "saved" went outward in the form of silence.
      // The flag may be zeroed only where the write really happened — that is the line
      // above, the only place where the image already lies on disk.
      diagLog("persistSync: ERROR " + errMsg(e).slice(0, 80));
      this.lastPersistReason = errMsg(e).slice(0, 80);
      return false;
    }
  }
  // F14: the reason for the last write refusal — for commands that must name it. An empty
  // string means "reason unknown", and the command then does NOT attribute any reason to the refusal:
  // an invented reason is worse than a missing one.
  persistFailHint(): string { return String(this.lastPersistReason || ""); }
  // V1-5: address of the image left in the slot by the last failed write ("" — none).
  persistFailSlot(): string { return String(this.lastPersistSlot || ""); }
  // V1-5: SHA-256 of the image in persistFailSlot() ("" — image not confirmed, do not touch the slot).
  persistFailSlotSha(): string { return String(this.lastPersistSlotSha || ""); }
  flush(): void { try { this.persistSync(); } catch {} }
  close(): void {
    // FIX-2: the heartbeat is stopped FIRST. Otherwise a tick could come after releaseLockFile
    // and touch the mtime of an already released (or already foreign) lock.
    this.stopLockHeartbeat();
    this.unregisterProcessHooks();
    try { this.persistSync(); } catch {}
    // FENCE (path 5 of 6): fsyncFileSync opens the file in "r+" mode. On Windows this is
    // a BUSY handle, because of which a parallel writer gets EPERM, so the call
    // is performed only while the lock is provably ours.
    try { if (this.fenceCheck("close:fsync-db")) fsyncFileSync(this.dbPath); } catch {}
    try { this.db.close(); } catch {}
    // H4 stale-lock FIX (scenario B): guaranteed release in finally — even on a throw above the lock does not hang.
    // The release decision is made by pid AND token (D7); on failure the file remains as is.
    try {
      if (this.holdsLock && this.lockPath) releaseLockFile(this.lockPath, this.lockToken);
    } catch {} finally { this.holdsLock = false; }
  }

  // legacy compatibility: on a migrated DB the session_id column is NOT NULL without a default —
  // an INSERT without it is silently swallowed (INSERT OR IGNORE). We detect its presence once.
  hasLegacySidColumn(): boolean {
    try { return this.allRaw<Row>("PRAGMA table_info(messages)").some(r => String(r.name) === "session_id"); }
    catch { return false; }
  }
  hasLegacySessionsId(): boolean {
    try { return this.allRaw<Row>("PRAGMA table_info(sessions)").some(r => String(r.name) === "id"); }
    catch { return false; }
  }
  // E4: is this session name tombstoned (deliberately destroyed)? A read failure is NOT a
  // "no": the caller must be able to tell "definitely not tombstoned" from "could not find out".
  // Returning false here keeps a fresh install working (the table is created by V8_DDL, so this
  // only happens if the schema is unreadable), and the guard below then also fails OPEN, which
  // is the safe direction for a guard whose failure mode would otherwise be a hard error.
  isSessionTombstoned(sessionName: string): boolean {
    try {
      const r = this.getRaw<Row>("SELECT name FROM session_tombstone WHERE name = ?", [String(sessionName || "")]);
      if (r) return true;
      // V2-6: on Windows a case variant of the name addresses the same MEMORY_*.md, so the tombstone
      // is compared case-insensitively: SQLite TEXT compares BINARY by default, and
      // a tombstone "Foo" would not block "foo". Comparison in JS — SQLite lower() does not fold
      // non-ASCII (Cyrillic). The identity of existing sessions is not changed by this.
      if (process.platform === "win32") {
        const low = String(sessionName || "").toLowerCase();
        for (const row of this.allRaw<Row>("SELECT name FROM session_tombstone")) {
          if (String((row as any)?.name ?? "").toLowerCase() === low) return true;
        }
      }
      return false;
    } catch (e) { return false; }
  }
  // FK safety: on the legacy schema messages.session_id → sessions.id;
  // we guarantee the parent row before INSERT of messages (otherwise OR IGNORE swallows it).
  //
  // E4: THE TOMBSTONE GUARD LIVES EXACTLY HERE, not in saveCurrentSessionInner. ensureSessionRow —
  // the single point through which resurrection of a session row goes, and it is called by FIVE
  // callers: saveCurrentSessionInner, cmdAttach, cmdSwitch, cmdNew and cmdRename. A guard in
  // one of them was bypassed by the other four: `delete X` → `attach X` from any tab →
  // the row is resurrected → autosave fills it, and the deleted session came back.
  // V2-1: there is no silent success here any more. On the legacy schema sessions(id TEXT PK, name UNIQUE)
  // the previous INSERT OR IGNORE on (id=sid, name) with id already taken (the tab previously lived under
  // ANOTHER name) was a successful no-op: the new name did not appear in sessions, while bindings/ownprov
  // and the st.name mirror had already moved to it, and the command reported success. Now:
  //   * we do NOT rename a foreign/old row under id=sid (that would destroy the past name);
  //   * id here is a surrogate, so when sid is taken we take a derived unique key;
  //   * the appearance of a row with the wanted name is VERIFIED, and a failure throws (the caller's
  //     transaction rolls back) instead of silently continuing.
  ensureSessionRow(sid: string, sessionName: string): void {
    if (this.isSessionTombstoned(sessionName)) {
      diagLog("ensureSessionRow: REFUSED resurrection of tombstoned '" + String(sessionName || "").slice(0, 40) + "' — row not created");
      return;
    }
    try {
      if (this.hasLegacySessionsId()) {
        // Name already exists under any row? Then insert nothing and touch nobody.
        if (!this.getRaw<Row>("SELECT name FROM sessions WHERE name = ?", [sessionName])) {
          let rowId = String(sid);
          if (this.getRaw<Row>("SELECT id FROM sessions WHERE id = ?", [rowId])) {
            rowId = sid + "#" + sessionName;
            let n = 2;
            while (this.getRaw<Row>("SELECT id FROM sessions WHERE id = ?", [rowId])) rowId = sid + "#" + sessionName + "#" + n++;
          }
          this.runRaw("INSERT OR IGNORE INTO sessions(id, name) VALUES(?, ?)", [rowId, sessionName]);
        }
      } else this.runRaw("INSERT OR IGNORE INTO sessions(name) VALUES(?)", [sessionName]);
      if (!this.getRaw<Row>("SELECT name FROM sessions WHERE name = ?", [sessionName])) {
        throw new Error("sessions row not created for «" + String(sessionName || "").slice(0, 40) + "» (sid=" + String(sid || "").slice(0, 12) + ")");
      }
    } catch (e) {
      diagLog("ensureSessionRow warn " + errMsg(e).slice(0, 80));
      throw e;
    }
  }

  // append-only INSERT OR IGNORE by (session_name, ext_id); H1: the caller checks changes()
  // C1 guard (H2): an empty ext_id is forbidden — otherwise UNIQUE(session_name,ext_id) lets duplicates through (name,NULL)
  insertMessage(opts: { sid: string; sessionName: string; extId: string; role: string; text: string; createdAt: string }): { changes: number; lastInsertRowid: number } {
    if (!opts.extId || !String(opts.extId).trim()) { diagLog("insertMessage: reject empty ext_id (H2/C1)"); throw new Error("empty ext_id (H2)"); }
    if (this.hasLegacySidColumn()) {
      return this.runRaw("INSERT OR IGNORE INTO messages(session_id, session_name, ext_id, role, text, created_at) VALUES(?, ?, ?, ?, ?, ?)",
        [opts.sid, opts.sessionName, opts.extId, opts.role, opts.text, opts.createdAt]);
    }
    return this.runRaw("INSERT OR IGNORE INTO messages(session_name, ext_id, role, text, created_at) VALUES(?, ?, ?, ?, ?)",
      [opts.sessionName, opts.extId, opts.role, opts.text, opts.createdAt]);
  }

  formatSqlResult(rows: Row[], maxRows = 100): string {
    // E (v9.5). "✅ Query executed" is a promise that the data reached the DB. With the
    // mainImageUnreadable latch there is nothing to promise: the image physically cannot go to disk (the database file
    // exists and is not read), so the very same SELECT would return the same rows on a database
    // that does not exist. Exactly what memoryOnlyNote() already declares outward must be
    // declared by sql too: otherwise `state` honestly writes "DB ONLY IN MEMORY", while the very next
    // `sql` command answers with a green checkmark over data that is in no file, —
    // and the operator sees two mutually exclusive answers in a row.
    //
    // The wording is the working one from v9.3 (it was there, and v9.4 rolled back to the base, losing it).
    // Compatibility with v9.4 is verified: the mainImageUnreadable field and the isMemoryOnly() observer
    // exist in v9.4 and mean exactly this state; the substitution changes ONLY the
    // status line, the signature, the row maximum, the header and the table body are untouched.
    const done = this.mainImageUnreadable ? "⚠️ Query executed ONLY IN MEMORY (not written to disk)" : "✅ Query executed";
    if (rows.length === 0) return done + ", 0 rows.";
    const cols = Object.keys(rows[0] || {});
    if (cols.length === 0) return done + ", 0 rows.";
    const head = cols.map(c => escapeMdCell(c)).join(" | ");
    const sep = cols.map(() => "---").join(" | ");
    const body = rows.slice(0, maxRows).map(r => cols.map(c => {
      const v = r[c];
      if (v === null || v === undefined) return "—";
      return escapeMdCell(String(v).slice(0, 10000));
    }).join(" | "));
    let out = "| " + head + " |\n| " + sep + " |\n" + body.map(r => "| " + r + " |").join("\n");
    if (rows.length > maxRows) out += "\n\n_... and " + (rows.length - maxRows) + " more row(s)._";
    return out;
  }

  // --- migrate() by migrate_v8.sql, idempotent, flag _meta.schema_v8_done ---
  // C4(a): backup copy of the DB before migration; the whole migration is one transaction;
  //   reconciliation of COUNT(*) before/after inside the transaction (mismatch ⇒ ROLLBACK + PANIC to the log + throw).
  // C4(b): FTS without DROP TABLE (DELETE+rebuild in the same transaction — a crash in the window loses no data).
  // C4(c): quarantine unknown:<full session_id> (substr 8 glues different sids together — a live DB fact).
  migrate(): void {
    if (this.readOnly) { diagLog("migrate: SKIP (read-only, foreign lock)"); return; }
    try { this.db.exec("CREATE TABLE IF NOT EXISTS _meta(k TEXT PRIMARY KEY, v TEXT)"); } catch {}
    let flag: string | null = null;
    try { flag = (this.getRaw<Row>("SELECT v FROM _meta WHERE k='schema_v8_done'") as any)?.v ?? null; } catch {}
    if (flag === "done") { diagLog("migrate: already done"); return; }
    // C4(a): backup copy of the DB before any writes.
    //
    // F1: the copy is an fs WRITE, and therefore it is incompatible with the fail-closed that
    // the mainImageUnreadable latch declares ("NOT A SINGLE write to disk"). The cause was not the copy itself,
    // but WHAT was copied: an inaccessible main image. The scenario — an antivirus or
    // indexer holds the file on the very first launch after installation:
    //   * openDbImageAtStart did not read the main image ( latch armed), slots were NOT read;
    //   * this.db is a NEW empty DB in memory, so `_meta.schema_v8_done` is absent in it
    //     and migrate() does not exit by the early `already done`, but really reaches this block;
    //   * `fs.existsSync(this.dbPath)` is a pure readability check via metadata, it
    //     BELIEVES that the file exists, and copyFileSync creates a REAL copy of the inaccessible image.
    // The result was not "one extra copy" but unbounded growth: the in-memory database is
    // new on every such launch, so the flag NEVER arises, and every failed startup attempt added
    // one more complete file — while not a single write to the database had happened and there was nothing to save.
    // Exactly the same class of problem as in D1 (slots are not considered over an unread
    // main file): if we have not read the file, we have no right to copy it — a copy
    // of an unreadable file is not insurance but garbage that takes space and looks like data.
    // The branch is skipped ENTIRELY — together with existsSync: existsSync itself is not dangerous here, but it
    // makes no sense when the answer is certainly "we do not know", and leaving it would mean reading
    // metadata of a file about which we declared that we know nothing.
    //
    // The migration itself is NOT cancelled: DDL, indexes and the `schema_v8_done` flag remain in
    // memory, and persistSync() at the end of migrate() will still refuse because of the latch, so nothing
    // goes to disk. Cancelling the migration itself would be wrong — then the empty in-memory database
    // would remain without a schema and ANY read would fall into "no such table".
    let prunedBackups = 0;
    if (!this.mainImageUnreadable) try {
      if (fs.existsSync(this.dbPath)) {
        const bak = this.dbPath + DB_PRE_V8_PREFIX + Date.now();
        fs.copyFileSync(this.dbPath, bak);
        diagLog("migrate: backup " + bak);
        // F4: cleanup of PREVIOUS copies. Here, not at startup: here we know for sure that the file
        // is ours and that we have just successfully copied it, so cleanup cannot interfere with
        // the insurance for the CURRENT run. We keep DB_SIDECAR_KEEP fresh ones, delete the rest.
        prunedBackups = pruneDbSidecars(this.dbPath, DB_PRE_V8_PREFIX, DB_SIDECAR_KEEP);
      }
    } catch (e) { diagLog("migrate: backup WARN " + errMsg(e).slice(0, 80)); }
    else diagLog("migrate: backup SKIP (main image unreadable — nothing to copy)");
    // The number of pruned copies is written NOWHERE and this is not an omission: there is no
    // `migrate` marker in the diagLog allowlist, so any line from here is discarded BEFORE accessing disk
    // (exactly as the already existing `migrate: backup` / `migrate: PANIC` are discarded).
    // Extending the allowlist for this is out of scope for F17: there are exactly 14 markers by the
    // owner's decision, and an extra marker would make the allowlist less strict, not more useful.
    void prunedBackups;
    const preMsg = this.countOrNull("messages");
    const preSess = this.countOrNull("sessions");
    this.db.exec("BEGIN IMMEDIATE");
    try {
    // 1. fresh DDL (SPEC §1 verbatim)
    try { this.db.exec(V8_DDL); } catch (e) { diagLog("migrate: fresh DDL warn " + errMsg(e).slice(0, 120)); }
    // 2. legacy guards: are there old columns?
    let cols: string[] = [];
    try { cols = this.allRaw<Row>("PRAGMA table_info(messages)").map(r => String(r.name)); } catch {}
    const hasSessionId = cols.includes("session_id");
    const hasSessionName = cols.includes("session_name");
    const hasExtId = cols.includes("ext_id");
    // If messages was created fresh (name PK variant) — the columns already exist, no backfill needed.
    if (hasSessionId && !hasSessionName) {
      try { this.runRaw("ALTER TABLE messages ADD COLUMN session_name TEXT"); } catch (e) { diagLog("migrate: add session_name warn " + errMsg(e).slice(0, 80)); }
    }
    if ((hasSessionId || hasSessionName) && !hasExtId) {
      try { this.runRaw("ALTER TABLE messages ADD COLUMN ext_id TEXT"); } catch (e) { diagLog("migrate: add ext_id warn " + errMsg(e).slice(0, 80)); }
    }
    // Backfill only for legacy (there is session_id).
    // C7: the only place reading session_map / session_owner_history — this branch,
    // strictly read-only (SELECT/UPDATE messages + INSERT bindings), table presence
    // is determined by a probe with fallback (no table → false → the branch is skipped).
    if (hasSessionId) {
      const q = (sql: string, p: unknown[] = []) => { try { return this.runRaw(sql, p); } catch (e) { diagLog("migrate backfill warn: " + errMsg(e).slice(0, 100)); return { changes: 0, lastInsertRowid: 0 }; } };
      const hasMap = (() => { try { this.getRaw("SELECT 1 FROM session_map LIMIT 1"); return true; } catch { return false; } })();
      const hasSess = (() => { try { this.getRaw("SELECT 1 FROM sessions LIMIT 1"); return true; } catch { return false; } })();
      const hasSoh = (() => { try { this.getRaw("SELECT 1 FROM session_owner_history LIMIT 1"); return true; } catch { return false; } })();
      const sessCols: string[] = (() => { try { return this.allRaw<Row>("PRAGMA table_info(sessions)").map(r => String(r.name)); } catch { return []; } })();
      const sessIdCol = sessCols.includes("id") ? "id" : null;
      if (hasMap) q("UPDATE messages SET session_name = (SELECT sm.session_name FROM session_map sm WHERE sm.session_id = messages.session_id) WHERE session_name IS NULL AND EXISTS (SELECT 1 FROM session_map sm WHERE sm.session_id = messages.session_id)");
      if (hasSess && sessIdCol) q("UPDATE messages SET session_name = (SELECT s.name FROM sessions s WHERE s." + sessIdCol + " = messages.session_id) WHERE session_name IS NULL AND EXISTS (SELECT 1 FROM sessions s WHERE s." + sessIdCol + " = messages.session_id)");
      if (hasSoh) {
        q("UPDATE messages SET session_name = (SELECT h.session_name FROM session_owner_history h WHERE h.session_id = messages.session_id AND h.to_ts IS NULL LIMIT 1) WHERE session_name IS NULL AND EXISTS (SELECT 1 FROM session_owner_history h WHERE h.session_id = messages.session_id AND h.to_ts IS NULL)");
        q("UPDATE messages SET session_name = (SELECT h.session_name FROM session_owner_history h WHERE h.session_id = messages.session_id ORDER BY h.from_ts DESC LIMIT 1) WHERE session_name IS NULL AND EXISTS (SELECT 1 FROM session_owner_history h WHERE h.session_id = messages.session_id)");
      }
      // C4(c): a stable key is the full session_id (substr 8 glues different sids together)
      q("UPDATE messages SET session_name = 'unknown:' || session_id WHERE session_name IS NULL");
      q("UPDATE messages SET ext_id = 'legacy-' || CAST(id AS TEXT) WHERE ext_id IS NULL");
      // bindings ← map + sessions fallback (H11)
      if (hasMap) q("INSERT OR IGNORE INTO bindings(session_id, session_name) SELECT session_id, session_name FROM session_map");
      if (hasSess && sessIdCol) q("INSERT OR IGNORE INTO bindings(session_id, session_name) SELECT " + sessIdCol + ", name FROM sessions WHERE name NOT IN (SELECT session_name FROM bindings)");
      // C4(b)+H12: FTS rebuild without DROP TABLE (we do not touch the table and the messages data),
      // we recreate the triggers; everything is in the migration transaction — a crash is rolled back entirely.
      // An error here (outside the q helper) is fatal: it leads to ROLLBACK + PANIC below.
      this.db.exec("DROP TRIGGER IF EXISTS messages_ai; DROP TRIGGER IF EXISTS messages_ad; DROP TRIGGER IF EXISTS messages_au;");
      this.db.exec("CREATE VIRTUAL TABLE IF NOT EXISTS messages_fts USING fts5(text, content='messages', content_rowid='id', tokenize='unicode61');");
      this.db.exec("DELETE FROM messages_fts;");
      this.runRaw("INSERT INTO messages_fts(rowid, text) SELECT id, text FROM messages");
      this.db.exec("CREATE TRIGGER messages_ai AFTER INSERT ON messages BEGIN INSERT INTO messages_fts(rowid,text) VALUES(new.id,new.text); END;");
      this.db.exec("CREATE TRIGGER messages_au AFTER UPDATE ON messages BEGIN INSERT INTO messages_fts(messages_fts,rowid,text) VALUES('delete',old.id,old.text); INSERT INTO messages_fts(rowid,text) VALUES(new.id,new.text); END;");
      this.db.exec("CREATE TRIGGER messages_ad AFTER DELETE ON messages BEGIN INSERT INTO messages_fts(messages_fts,rowid,text) VALUES('delete',old.id,old.text); END;");
      {
        const gap = Number((this.getRaw<Row>("SELECT (SELECT COUNT(*) FROM messages) - (SELECT COUNT(*) FROM messages_fts) AS g") as any)?.g);
        if (!Number.isFinite(gap) || gap !== 0) throw new Error("migrate: FTS gap=" + String(gap));
      }
    }
    // C1: the UNIQUE index outside if(hasSessionId) — it applies to a fresh DB too, otherwise (name,NULL) duplicates on a fresh install
    // D3-hardening: a UNIQUE index error is loud (without catch{}), it leads to ROLLBACK+PANIC.
    this.runRaw("CREATE INDEX IF NOT EXISTS idx_messages_session_name ON messages(session_name)");
    this.runRaw("CREATE UNIQUE INDEX IF NOT EXISTS idx_messages_session_ext ON messages(session_name, ext_id)");
    // C4(a): reconciliation of COUNT(*) before/after inside the transaction, before COMMIT
    // D3-hardening: hard invariants before COMMIT — NULL/empty keys and duplicates
    // mean a corrupted backfill; we throw ⇒ ROLLBACK+PANIC, the flag is not set.
    {
      let nullKeys = 0;
      try { nullKeys = Number((this.getRaw<Row>("SELECT COUNT(*) AS c FROM messages WHERE session_name IS NULL OR TRIM(session_name) = '' OR ext_id IS NULL OR TRIM(ext_id) = ''") as any)?.c ?? 0); } catch (e) { throw new Error("migrate: NULL-check failed: " + errMsg(e).slice(0, 120)); }
      if (!Number.isFinite(nullKeys)) throw new Error("migrate: NULL-check non-finite");
      if (nullKeys !== 0) throw new Error("migrate: NULL session_name/ext_id rows=" + nullKeys + " (corrupted backfill, rollback)");
      let dups = 0;
      try { dups = Number((this.getRaw<Row>("SELECT COUNT(*) AS c FROM (SELECT session_name, ext_id FROM messages GROUP BY session_name, ext_id HAVING COUNT(*) > 1)") as any)?.c ?? 0); } catch (e) { throw new Error("migrate: dup-check failed: " + errMsg(e).slice(0, 120)); }
      if (dups !== 0) throw new Error("migrate: duplicate (session_name,ext_id) groups=" + dups + " (rollback)");
      let ftsGap2 = 0;
      try { ftsGap2 = Number((this.getRaw<Row>("SELECT (SELECT COUNT(*) FROM messages) - (SELECT COUNT(*) FROM messages_fts) AS g") as any)?.g ?? NaN); } catch {}
      if (Number.isFinite(ftsGap2) && ftsGap2 !== 0) throw new Error("migrate: FTS gap=" + String(ftsGap2));
    }
    const postMsg = this.countOrNull("messages");
    const postSess = this.countOrNull("sessions");
    if ((preMsg !== null && postMsg !== preMsg) || (preSess !== null && postSess !== preSess)) {
      throw new Error("migrate: COUNT mismatch pre/post messages=" + preMsg + "/" + postMsg + " sessions=" + preSess + "/" + postSess);
    }
    try { this.runRaw("INSERT OR REPLACE INTO _meta(k, v) VALUES('schema_v8_done', 'done')"); } catch {}
    this.db.exec("COMMIT");
    } catch (e) {
      try { this.db.exec("ROLLBACK"); } catch {}
      diagLog("migrate: PANIC rolled back: " + errMsg(e).slice(0, 200));
      throw e;
    }
    this.persistSync();
    diagLog("migrate: done");
  }
}

// ========== 4. E3: SELECT/WITH-only guard WITHOUT heuristics (C5: honest checks) ==========

// C5: sql.js is synchronous — a long SELECT cannot be interrupted, so be honest:
// length pre-check before execution + slow-log after. There is no fake abort timeout.
const MAX_SQL_CHARS = 5000;

// ========== H3: execution-safety caps + attribution (row/time/OFFSET/heavy) ==========
// H3 structural decision: only execution safety + attribution remain.
// hard-cap on rows/time/OFFSET, timeout (honest: sql.js is sync — interruption
// is impossible, so post-execution time-cap + refusal BEFORE execution for heavy queries),
// refusal for an obviously long/heavy query (express estimate before execution).
const H3_ROW_CAP = 200; // row hard-cap: LIMIT clamp (applyAutoLimit)
const H3_OFFSET_CAP = 10000; // OFFSET above → refusal (guardH3Limits)
const H3_SQL_TIMEOUT_MS = 3000; // wall-clock time-cap of SQL execution
const H3_SLOW_AGG_MS = 1000; // lower slow-log threshold for aggregates
const H3_MAX_SESSION_NAME_LEN = 64; // name limit for attach/switch/new (characters)

// Shadow copy of the same length: '...'/"..."/`...` strings and --, /* */ comments are overwritten
// with spaces (line breaks are preserved). Needed so that `;`, LIMIT, FROM inside
// literals/comments do not affect the checks, and indices match the original.
function shadowSql(q: string): string {
  const n = q.length;
  const out: string[] = new Array(n);
  let i = 0;
  while (i < n) {
    const c = q[i];
    const nx = i + 1 < n ? q[i + 1] : "";
    // string literals
    if (c === "'" || c === '"' || c === "`") {
      const quote = c;
      out[i] = " "; i++;
      while (i < n) {
        const d = q[i];
        if (d === "\n") { out[i] = "\n"; i++; continue; }
        if (d === quote) {
          const nn = i + 1 < n ? q[i + 1] : "";
          // V3-10: doubled quote — escape in all three SQLite dialects, including ``.
          if (nn === quote) { out[i] = " "; out[i + 1] = " "; i += 2; continue; }
          out[i] = " "; i++; break;
        }
        out[i] = " "; i++;
      }
      continue;
    }
    // V3-10: [identifier] (MSSQL style, SQLite accepts it): erased as a literal,
    // otherwise `;`, `--` and `?` inside the brackets would be seen as SQL operators.
    if (c === "[") {
      out[i] = " "; i++;
      while (i < n) {
        const d = q[i];
        if (d === "\n") { out[i] = "\n"; i++; continue; }
        if (d === "]") { out[i] = " "; i++; break; }
        out[i] = " "; i++;
      }
      continue;
    }
    // -- to end of line
    if (c === "-" && nx === "-") {
      out[i] = " "; out[i + 1] = " "; i += 2;
      while (i < n && q[i] !== "\n") { out[i] = " "; i++; }
      continue;
    }
    // /* ... */
    if (c === "/" && nx === "*") {
      out[i] = " "; out[i + 1] = " "; i += 2;
      while (i < n && !(q[i] === "*" && i + 1 < n && q[i + 1] === "/")) {
        out[i] = q[i] === "\n" ? "\n" : " "; i++;
      }
      if (i < n) { out[i] = " "; i++; }
      if (i < n) { out[i] = q[i] === "\n" ? "\n" : " "; i++; }
      continue;
    }
    out[i] = c; i++;
  }
  return out.join("");
}

function stripSqlComments(q: string): string {
  // Honest comment removal without touching strings: walk the original, respecting strings.
  let out = "";
  let j = 0;
  const n = q.length;
  let quote: string | null = null;
  while (j < n) {
    const c = q[j];
    const nx = j + 1 < n ? q[j + 1] : "";
    if (quote) {
      out += c;
      if (c === quote) {
        // V3-10: doubled quote ('' "" ``) — escape, we stay inside.
        if (nx === quote) { out += nx; j += 2; continue; }
        quote = null;
      }
      j++; continue;
    }
    if (c === "'" || c === '"' || c === "`") { quote = c; out += c; j++; continue; }
    // V3-10: [identifier] is copied whole: `--` and `;` inside are not a comment.
    if (c === "[") {
      out += c; j++;
      while (j < n && q[j] !== "]") { out += q[j]; j++; }
      if (j < n) { out += "]"; j++; }
      continue;
    }
    if (c === "-" && nx === "-") { out += " "; j += 2; while (j < n && q[j] !== "\n") j++; continue; }
    if (c === "/" && nx === "*") {
      out += " "; j += 2;
      while (j < n && !(q[j] === "*" && j + 1 < n && q[j + 1] === "/")) {
        if (q[j] === "\n") out += "\n";
        j++;
      }
      if (j < n) j++; if (j < n) j++; out += " ";
      continue;
    }
    out += c; j++;
  }
  return out;
}

// Positions of `;` outside strings/comments (via shadow — there they are absent inside literals).
function outerSemis(q: string): number[] {
  const sh = shadowSql(q);
  const pos: number[] = [];
  for (let i = 0; i < sh.length; i++) if (sh[i] === ";") pos.push(i);
  return pos;
}

function guardSelectOnly(input: string): { ok: boolean; reason?: string; query?: string } {
  if (ALLOW_ANY_SQL === true) return { ok: true, query: String(input || "").trim().normalize("NFC") };
  const t = String(input || "").trim().normalize("NFC");
  if (!t) return { ok: false, reason: "empty" };
  if (t.length > MAX_SQL_CHARS) return { ok: false, reason: "too-long" };
  const noComments = stripSqlComments(t);
  // `;` inside a string literal is not a separator (C5): we consider only outer ones.
  const semis = outerSemis(noComments);
  let q: string;
  if (semis.length > 0) {
    // V3-10: empty statements do not count as a second statement. SQLite executes
    // `SELECT 1;;` (and `;;SELECT 1`) as one SELECT; the previous code required EXACTLY one `;`.
    const segments: string[] = [];
    let prev = 0;
    for (const p of semis) { segments.push(noComments.slice(prev, p)); prev = p + 1; }
    segments.push(noComments.slice(prev));
    const nonEmpty = segments.filter(s => s.trim().length > 0);
    if (nonEmpty.length !== 1) return { ok: false, reason: "multi-statement" };
    q = nonEmpty[0].trim();
  } else q = noComments.trim();
  if (!q) return { ok: false, reason: "empty" };
  if (q.length > MAX_SQL_CHARS) return { ok: false, reason: "too-long" };
  const m = q.match(/^\(?\s*([A-Za-z]+)/);
  const first = (m?.[1] || "").toUpperCase();
  if (first !== "SELECT" && first !== "WITH") return { ok: false, reason: "not-SELECT-only" };
  // F1: modifying CTEs are rejected at the guard level (before the applyAutoLimit wrapper).
  // shadowSql overwrites literals/comments: 'INSERT...' inside a string does not cause a false positive.
  // V3-4: the word is caught by the GRAMMAR of the command (INSERT INTO / REPLACE INTO / DELETE FROM /
  // UPDATE <table>), not by any occurrence: replace(text,'a','b') is a scalar function,
  // not REPLACE INTO, and no longer gets a false modifying-CTE diagnosis.
  if (/\b(?:insert\s+(?:or\s+\w+\s+)?into|replace\s+into|delete\s+from|update\s+(?:or\s+\w+\s+)?(?:"[^"]+"|`[^`]+`|\[[^\]]+\]|[A-Za-z_][\w.$]*))/i.test(shadowSql(q))) {
    return { ok: false, reason: "modifying-CTE" };
  }
  return { ok: true, query: q };
}
function applyAutoLimit(query: string): { wrapped: string; cap: number } {
  // C5: do not break ORDER BY … LIMIT … OFFSET — OFFSET is preserved in the wrapper.
  // Only a trailing top-level LIMIT/OFFSET is considered (outside strings/comments).
  const sh = shadowSql(query);
  const m = sh.match(/(?:\bLIMIT\s+(\d+)(?:\s*,\s*(\d+)|\s+\bOFFSET\s+(\d+))?|\bOFFSET\s+(\d+))\s*$/i);
  let cap = 100;
  let offset: number | null = null;
  let base = query.trim();
  if (m && m.index !== undefined) {
    const parseCnt = (v: string | undefined, dflt: number): number => {
      if (v === undefined) return dflt;
      const n = parseInt(v, 10);
      return Number.isFinite(n) ? n : dflt;
    };
    const parseOff = (v: string | undefined): number => {
      if (v === undefined) return 0;
      const n = parseInt(v, 10);
      return Number.isFinite(n) ? n : 0;
    };
    if (m[1] !== undefined) {
      if (m[2] !== undefined) { // LIMIT off, cnt (SQLite): first is offset, second is limit
        offset = parseOff(m[1]);
        // D5: LIMIT 0 — honest 0 rows (0 is finite, does not turn into 100)
        // H3: hard row-cap — clamp to H3_ROW_CAP.
        cap = Math.min(parseCnt(m[2], 100), H3_ROW_CAP);
      } else {
        cap = Math.min(parseCnt(m[1], 100), H3_ROW_CAP);
        if (m[3] !== undefined) offset = parseOff(m[3]);
      }
      base = query.slice(0, m.index).trim();
    } else if (m[4] !== undefined) { // bare OFFSET without LIMIT
      offset = parseOff(m[4]);
      base = query.slice(0, m.index).trim();
    }
  }
  const off = offset !== null ? " OFFSET " + offset : "";
  return { wrapped: "SELECT * FROM (" + base + ") AS _q LIMIT " + cap + off, cap };
}
// D1: single substitution path for :current/:name BEFORE the first execution.
// sql.js: an unbound named parameter = NULL without an error ⇒ WHERE session_name=:current silently returned 0 rows.
// E2-fix: substitution ONLY outside string literals ('...', "...", `...`) and outside comments (--, /* */).
// A naive replace broke literals: text=':current' → text=''<esc>'' (MAJOR).
function substituteSessionParams(q: string, cur: string): string {
  const esc = String(cur || "").replace(/'/g, "''");
  const repl = "'" + esc + "'";
  const isWord = (c: string): boolean => c !== "" && /[A-Za-z0-9_]/.test(c);
  let out = "";
  let i = 0;
  const n = q.length;
  while (i < n) {
    const c = q[i];
    const nx = i + 1 < n ? q[i + 1] : "";
    // string literals — copy verbatim ('' / "" inside are escapes, we stay inside)
    if (c === "'" || c === '"' || c === "`") {
      const quote = c;
      out += c; i++;
      while (i < n) {
        const d = q[i];
        const dn = i + 1 < n ? q[i + 1] : "";
        if (quote === "'" && d === "'" && dn === "'") { out += "''"; i += 2; continue; }
        if (quote === '"' && d === '"' && dn === '"') { out += '""'; i += 2; continue; }
        out += d; i++;
        if (d === quote) break;
      }
      continue;
    }
    // -- comment to end of line — no substitution
    if (c === "-" && nx === "-") {
      out += c + nx; i += 2;
      while (i < n && q[i] !== "\n") { out += q[i]; i++; }
      continue;
    }
    // /* ... */ comment — no substitution
    if (c === "/" && nx === "*") {
      out += c + nx; i += 2;
      while (i < n && !(q[i] === "*" && i + 1 < n && q[i + 1] === "/")) { out += q[i]; i++; }
      if (i < n) { out += "*"; i++; }
      if (i < n) { out += "/"; i++; }
      continue;
    }
    // named parameters — only outside literals/comments, with a \b tail
    if (c === ":") {
      if (q.startsWith(":current", i) && !isWord(q[i + 8] || "")) { out += repl; i += 8; continue; }
      if (q.startsWith(":name", i) && !isWord(q[i + 5] || "")) { out += repl; i += 5; continue; }
      out += c; i++;
      continue;
    }
    out += c; i++;
  }
  return out;
}
// V3-9: parameter check BEFORE execution, by a single function (a test cuts it too).
// sql.js binds an unbound named parameter to NULL without an error, so
// @1 / :1 passed the old allowlist (`:([A-Za-z_]\w*)` did not match a digit) and silently
// gave 0 rows ("❌ Not found") instead of an honest refusal. EXACTLY
// :current / :name are allowed; numeric and any other named forms are rejected.
// Returns the refusal text or null.
function sqlUnsupportedParam(shadow: string): string | null {
  const sh = String(shadow || "");
  const named = Array.from(sh.matchAll(/:([A-Za-z0-9_$]+)/g)).map(m => ":" + m[1]);
  for (const p of named) {
    if (p !== ":current" && p !== ":name") return "❌ Only named parameters :current / :name are allowed (" + p + " is forbidden).";
  }
  if (sh.includes("?")) return "❌ Only named parameters :current / :name are allowed (positional ? is forbidden).";
  const mAt = /@([A-Za-z0-9_$]+)/.exec(sh);
  if (mAt) return "❌ Only named parameters :current / :name are allowed (@" + mAt[1] + " is forbidden).";
  const mDol = /\$([A-Za-z0-9_$]+)/.exec(sh);
  if (mDol) return "❌ Only named parameters :current / :name are allowed ($" + mDol[1] + " is forbidden).";
  return null;
}

// H1: hasFtsScope is removed entirely — FTS search over all sessions is legitimate without JOIN/filter/flag.
// Row attribution — post-check against the result data (j2FindKeys/k1ResolveIdKey) + header/footer in cmdSql.
// H3: the self-signed flag allow_cross_session is REMOVED together with the function (there are no bypass flags).

// G2 count-DoS cap (F5 ses_f4b4a6344ffehSoUcqza6M0HAi): COUNT(*) over the cross-join
// messages x messages_fts produced ~27.5M rows (5247x5247) in hundreds of ms, and the wrapper
// applyAutoLimit (SELECT * FROM (...) LIMIT N) does NOT help — the inner aggregate
// still performs a full scan before the outer LIMIT. sql.js is synchronous — interrupting
// execution is impossible, so the protection is refusal BEFORE execution + slow-log AFTER.
// allowlist: sessions/bindings/_meta/catalog — always; messages/messages_fts aggregate —
// only with a session_name = literal/:current/:name filter; multi-source aggregate — refusal.
// H1: AGG_SLOW_MS is removed (replaced by H3_SLOW_AGG_MS); the guardAggregate isolation is removed.
// H2/H3 use isAggregateQuery/targetsLargeTable/hasMultiSource as utilities (not refusals).
function isAggregateQuery(shadowLower: string): boolean {
  const sh = String(shadowLower || "").toLowerCase();
  // V3-11: the aggregate list is extended: group_concat/string_agg, json_group_array/object,
  // jsonb_group_array/object, total. Otherwise group_concat(text) without GROUP BY session_name
  // passed the gate and signed foreign texts with the name of an arbitrary row.
  if (/\b(count|sum|avg|min|max|total|group_concat|string_agg|json_group_array|json_group_object|jsonb_group_array|jsonb_group_object)\s*\(/.test(sh)) return true;
  if (/\bgroup\s+by\b/.test(sh)) return true;
  return false;
}
function targetsLargeTable(shadowLower: string): boolean {
  const sh = String(shadowLower || "").toLowerCase();
  return /\bmessages_fts\b/.test(sh) || /\bmessages\b/.test(sh);
}
// Multi-source: a comma at depth 0 in the FROM area or a JOIN at depth 0.
// Works on shadow (literals/comments overwritten), parentheses are accounted for.
function hasMultiSource(shadowLower: string): boolean {
  const sh = String(shadowLower || "").toLowerCase();
  // V3-6: a space is NOT part of the accumulated token. Previously "messages limit 5" glued into
  // one token, the stop word `limit` did not fire until the comma, and LIMIT 5, 10 was counted as a join.
  const stopWord = /^(where|limit|offset|having|window|union|except|intersect|values)$/;
  let idx = 0;
  while (true) {
    const m = /\bfrom\b/g;
    m.lastIndex = idx;
    const f = m.exec(sh);
    if (!f) break;
    let i = f.index + 4;
    let depth = 0;
    let tok = "";
    let prev = "";
    const flushTok = (): boolean => {
      const t = tok.trim();
      tok = "";
      if (!t) return false;
      if (t === "by" && (prev === "order" || prev === "group")) return true;
      if (stopWord.test(t)) return true;
      if (/(^|\s)join$/.test(t)) return true;
      prev = t;
      return false;
    };
    while (i < sh.length) {
      const c = sh[i];
      if (c === "(") { flushTok(); depth++; i++; continue; }
      if (c === ")") { flushTok(); if (depth === 0) break; depth--; i++; continue; }
      if (depth === 0 && c === ",") return true;
      if (/[a-z0-9_]/.test(c)) { tok += c; i++; continue; }
      if (/\s/.test(c)) { if (flushTok()) break; i++; continue; }
      flushTok();
      i++;
    }
    idx = f.index + 4;
  }
  // fallback: explicit JOIN outside strings/comments (shadow) — multi-source
  if (/\b(join|cross\s+join|inner\s+join|left\s+(outer\s+)?join|right\s+(outer\s+)?join)\b/.test(sh)) {
    // make sure the JOIN comes with FROM (and not inside a literal — shadow is already clean)
    if (/\bfrom\b/.test(sh)) return true;
  }
  return false;
}
// H1: the G2 count-DoS guard is removed entirely (hasSessionFilter/guardAggregate) — aggregates over all
// sessions are legitimate with attribution (H2 guardAttribution: GROUP BY session_name).
// Execution protection: guardH3Limits (OFFSET/RECURSIVE/aggregate-no-limit) + applyAutoLimit
// (hard-cap H3_ROW_CAP) + slow-log/time-cap in cmdSql. The helpers isAggregateQuery/
// targetsLargeTable/hasMultiSource are kept as utilities for H2/H3.

// ========== 4b. H2 ATTRIBUTION (wave1/h2): read isolation removed, instead of a ban — a signature ==========
// Structural decision: output always contains session_name (for aggregates —
// GROUP BY session_name), header "own session: <name>", footer "own: N · foreign: M".
// Empty result — header+footer with zeros (cmdSql: rows.length === 0 → "❌ Not found").
const H2_ATTR_TABLES = ["messages", "messages_fts"];
function h2TargetsAttr(shadowLower: string): boolean {
  const sh = String(shadowLower || "").toLowerCase();
  return H2_ATTR_TABLES.some(t => new RegExp("\\b" + t + "\\b").test(sh));
}
function h2IsCatalogOnly(shadowLower: string): boolean {
  const sh = String(shadowLower || "").toLowerCase();
  if (h2TargetsAttr(sh)) return false;
  return /\b(sessions|bindings|_meta|sqlite_master|sqlite_schema)\b/.test(sh);
}
function h2HasGroupBySession(shadowLower: string): boolean {
  // V3-5: only the GROUP BY LIST (up to ORDER BY/HAVING/LIMIT/WINDOW/UNION/;), otherwise
  // `GROUP BY role ORDER BY session_name` counted session_name from ORDER BY.
  const sh = String(shadowLower || "");
  const m = /group\s+by\s+([\s\S]*?)(?=\border\s+by\b|\bhaving\b|\blimit\b|\bwindow\b|\bunion\b|\bexcept\b|\bintersect\b|;|$)/i.exec(sh);
  if (!m) return false;
  return /\bsession_name\b/i.test(m[1]);
}
// select-list (the text between the outer SELECT and the outer FROM at depth 0 in shadow).
// Returns { hasStar, hasSession }. DISTINCT/comments are already overwritten in shadow, but
// we extract from the ORIGINAL at the same indices (lengths match — see shadowSql).
function h2SelectListInfo(query: string): { hasStar: boolean; hasSession: boolean; isAmbiguous: boolean } {
  const q = String(query || "");
  const sh = shadowSql(q);
  // V3-7: take the OUTER SELECT..FROM (skipping CTEs/subqueries), not the first one found:
  // otherwise WITH x AS (SELECT * FROM messages) SELECT * FROM x, sessions saw `*` from the CTE.
  const r = k1OuterSelectRange(sh);
  if (!r) return { hasStar: false, hasSession: false, isAmbiguous: true };
  const end = r.from >= 0 ? r.from : sh.length;
  const listOrig = q.slice(r.sel + 6, end);
  const listSh = sh.slice(r.sel + 6, end);
  // subquery in the select-list (parentheses) — ambiguous, do not rewrite automatically
  if (/[()]/.test(listSh)) return { hasStar: false, hasSession: /session_(name|id)/i.test(listOrig), isAmbiguous: true };
  return {
    hasStar: /(^|[\s,])\*/.test(listSh),
    hasSession: /session_(name|id)/i.test(listOrig),
    isAmbiguous: false,
  };
}
// V3-7: FROM part of the OUTER SELECT (lowercase) or null.
function h2OuterFromPart(query: string): string | null {
  try {
    const sh = shadowSql(query);
    const r = k1OuterSelectRange(sh);
    if (!r || r.from < 0) return null;
    return sh.slice(r.from + 4, k1FromEnd(sh, r.from)).toLowerCase();
  } catch { return null; }
}
// V3-7: whether `*` from outer sources yields a session_name column. Direct messages/bindings
// have it; a CTE is checked recursively against its body (star + sources).
function h2StarHasSession(query: string, depth = 0): boolean {
  if (depth > 4) return false;
  try {
    const fromPart = h2OuterFromPart(query);
    if (fromPart === null) return false;
    if (/\b(messages|bindings)\b/.test(fromPart)) return true;
    const ctes = k1ParseCtes(query);
    for (const [name, cte] of ctes) {
      if (!new RegExp("\\b" + name + "\\b").test(fromPart)) continue;
      if (/\bsession_name\b/i.test(cte.bodyShadow)) return true;
      const inner = k1OuterSelectRange(cte.bodyShadow);
      const listSh = inner ? cte.bodyShadow.slice(inner.sel + 6, inner.from >= 0 ? inner.from : cte.bodyShadow.length) : "";
      if (/(^|[\s,])\*/.test(listSh) && h2StarHasSession(cte.bodyOrig, depth + 1)) return true;
    }
    return false;
  } catch { return false; }
}
// H2-guard: called in cmdSql FIRST (H1: guardAggregate removed; H3 guardH3Limits goes second).
// Catalog and queries outside ATTR tables — ok. An aggregate over ATTR tables without
// GROUP BY session_name — refusal with a clear error. JOIN (multi-source) over
// ATTR tables without session_name in the select-list — refusal (attribution of each
// side is needed: add m.session_name, f.session_name … or the resulting session_name).
function guardAttribution(query: string): { ok: boolean; reason?: string; message?: string } {
  const q = String(query || "");
  const sh = shadowSql(q).toLowerCase();
  if (h2IsCatalogOnly(sh)) return { ok: true };
  if (!h2TargetsAttr(sh)) return { ok: true };
  if (isAggregateQuery(sh) && !h2HasGroupBySession(sh)) {
    return {
      ok: false, reason: "h2-aggregate-no-groupby",
      message: "❌ Aggregate without GROUP BY session_name rejected (H2 attribution): add session_name to SELECT and GROUP BY session_name — e.g.: SELECT session_name, COUNT(*) AS c FROM messages GROUP BY session_name.",
    };
  }
  if (hasMultiSource(sh)) {
    const info = h2SelectListInfo(q);
    // V3-7: `*` from messages/bindings already contains session_name (including via a CTE) —
    // we do not require an explicit list where the column is actually in the output.
    const starAttributed = info.hasStar && h2StarHasSession(q);
    if (!info.hasSession && !starAttributed) {
      return {
        ok: false, reason: "h2-join-no-attribution",
        message: "❌ JOIN without attribution rejected (H2): add session_name for each side (e.g. m.session_name, f.session_name) or the resulting session_name in SELECT.",
      };
    }
  }
  return { ok: true };
}
// H2-rewrite: an explicit column list without session_name (single source,
// not an aggregate) → auto-add ", session_name" before the outer FROM.
// SELECT * — unchanged (session_name is already in the output). Aggregates / JOIN /
// ambiguous select-lists (subqueries) / WITH — unchanged (covered by the guard + post-check).
function autoAddSessionName(query: string): string {
  const q = String(query || "");
  const sh = shadowSql(q).toLowerCase();
  if (h2IsCatalogOnly(sh) || !h2TargetsAttr(sh)) return q;
  // L2/V3-8: the decision is made on the OUTER FROM, not on the presence of the word messages
  // anywhere. If the first source of the outer FROM is messages_fts (it has no session_name),
  // auto-adding would give "no such column: session_name"; messages in a WHERE subquery
  // does not make the outer table messages.
  const outerFrom = h2OuterFromPart(q);
  if (outerFrom !== null && /^\s*messages_fts\b/.test(outerFrom) && !/\bmessages\b/.test(outerFrom)) return q;
  if (isAggregateQuery(sh) || hasMultiSource(sh)) return q;
  if (/^\s*with\b/i.test(sh)) return q;
  const info = h2SelectListInfo(q);
  if (info.isAmbiguous || info.hasSession || info.hasStar) return q;
  const shOrig = shadowSql(q);
  const mSel = /\bselect\b/i.exec(shOrig);
  const mFrom = /\bfrom\b/i.exec(shOrig);
  if (!mSel || !mFrom || mFrom.index < mSel.index) return q;
  const listPart = q.slice(mSel.index + 6, mFrom.index);
  if (!listPart.trim()) return q; // "SELECT FROM" — let it fail with a natural SQL error
  return q.slice(0, mFrom.index).replace(/\s+$/, "") + ", session_name " + q.slice(mFrom.index);
}

// ========== J2 PROVENANCE BY DATA (wave_J2) ==========
// Rule: id/rowid → ground-truth lookup in messages
// (id → session_name from the DB; own/foreign by truth, a mismatch of the claimed
// session_name — a "signature substitution" mark); only session_name/session_id →
// comparison with sessions/bindings + mark "claimed by the query, not confirmed
// by rows". UNION/mixed sets — row by row, foreign rows are not signed
// as own. Keys are searched among the already-aliased output columns (case-insensitive).
function j2FindKeys(rows: Row[]): { nameKey: string | null; sidKey: string | null; idKey: string | null } {
  if (!rows.length) return { nameKey: null, sidKey: null, idKey: null };
  const keys = Object.keys(rows[0] || {});
  let nameKey: string | null = null, sidKey: string | null = null, idKey: string | null = null;
  for (const k of keys) {
    const n = String(k).toLowerCase();
    if (n === "session_name" || n === "sessionname") { if (!nameKey) nameKey = k; }
    else if (n === "session_id" || n === "sessionid") { if (!sidKey) sidKey = k; }
    else if (n === "id" || n === "rowid" || n === "oid" || n === "_rowid_" || n === "message_id" || n === "mid") { if (!idKey) idKey = k; }
  }
  return { nameKey, sidKey, idKey };
}
// Strict row-id parse: integers only (number or /^-?\d+$/); everything else — null
// (text/constant/expression in the id column does not become attribution).
function j2ParseRowId(v: unknown): number | null {
  if (v === null || v === undefined) return null;
  if (typeof v === "number") return Number.isInteger(v) ? v : null;
  const s = String(v).trim();
  if (!/^-?\d+$/.test(s)) return null;
  const n = Number(s);
  return Number.isSafeInteger(n) ? n : null;
}
// ========== K1 SIGNATURE BY DATA (wave_K/K1): id+content, aliases/CTE/UNION ==========
// J2 defect: the footer said "verified" checking only id — one could break through with
// `SELECT 2 AS id, 'alice' …` over foreign rows, the alias `myid`, CTE laundering, UNION mixing.
// K1 rule: "verified" — only if a row with such id AND such content
// (text/role) actually exists in the DB; otherwise own:0·foreign:0 + an explicit warning.
// The origin of a column (alias/CTE/UNION) is parsed from the query text:
// table-col (a direct table column, including through CTE/subquery/UNION) — honest;
// forged (literal/expression/substitution) — fail-closed 0/0; unknown — the old behavior.
// Honest queries (own messages, catalog, FTS-JOIN, GROUP BY aggregate) are unchanged.
type K1Prov = "table-col" | "forged" | "unknown";
interface K1ProvRes { prov: K1Prov; table: string | null; col: string | null }
const K1_MAX_DEPTH = 10;
const K1_ID_COLS = new Set(["id", "rowid", "oid", "_rowid_", "message_id", "mid"]);
const K1_ATTR_TABLES = new Set(["messages"]);
const K1_RESERVED = new Set(["where", "group", "order", "limit", "offset", "having", "join", "left", "right", "inner", "outer", "cross", "full", "natural", "union", "except", "intersect", "on", "using", "select", "from", "with", "as", "distinct", "all", "by", "and", "or", "not", "null", "limit"]);
function k1IsWordChar(c: string): boolean { return c !== "" && /[A-Za-z0-9_$]/.test(c); }
// Outer SELECT..FROM at depth 0. from=-1 — no FROM (constant SELECT).
function k1OuterSelectRange(s: string, fromIdx = 0): { sel: number; from: number } | null {
  const low = s.toLowerCase();
  let depth = 0, sel = -1;
  for (let i = fromIdx; i < s.length; i++) {
    const c = s[i];
    if (c === "(") depth++;
    else if (c === ")") depth = Math.max(0, depth - 1);
    else if (depth === 0 && low.startsWith("select", i) && !k1IsWordChar(s[i - 1] || " ") && !k1IsWordChar(s[i + 6] || " ")) { sel = i; break; }
  }
  if (sel < 0) return null;
  depth = 0;
  for (let i = sel + 6; i < s.length; i++) {
    const c = s[i];
    if (c === "(") depth++;
    else if (c === ")") { if (depth === 0) break; depth--; }
    else if (depth === 0 && low.startsWith("from", i) && !k1IsWordChar(s[i - 1] || " ") && !k1IsWordChar(s[i + 4] || " ")) return { sel, from: i };
  }
  return { sel, from: -1 };
}
// Ranges of list items split by top-level commas (depth 0).
function k1SplitTopRanges(s: string, from: number, to: number): [number, number][] {
  const out: [number, number][] = [];
  let depth = 0, start = from;
  for (let i = from; i < to; i++) {
    const c = s[i];
    if (c === "(") depth++;
    else if (c === ")") depth = Math.max(0, depth - 1);
    else if (c === "," && depth === 0) { out.push([start, i]); start = i + 1; }
  }
  out.push([start, to]);
  return out;
}
// Top-level UNION/EXCEPT/INTERSECT branches (sh — shadow, orig — the original of the same length).
function k1SplitBranches(sh: string, orig: string): { sh: string; orig: string }[] {
  const bounds: number[] = [0];
  let depth = 0;
  const low = sh.toLowerCase();
  for (let i = 0; i < sh.length; i++) {
    const c = sh[i];
    if (c === "(") depth++;
    else if (c === ")") depth = Math.max(0, depth - 1);
    else if (depth === 0 && (low.startsWith("union", i) || low.startsWith("except", i) || low.startsWith("intersect", i))) {
      const kw = low.startsWith("union", i) ? 5 : low.startsWith("except", i) ? 6 : 9;
      if (!k1IsWordChar(sh[i - 1] || " ") && !k1IsWordChar(sh[i + kw] || " ")) bounds.push(i);
    }
  }
  bounds.push(sh.length);
  return bounds.slice(0, -1).map((b, k) => {
    const e = bounds[k + 1];
    let s = sh.slice(b, e), o = orig.slice(b, e);
    if (k > 0) { s = s.replace(/^\s*(union|except|intersect)\b\s*(all|distinct)?/i, " "); o = o.replace(/^\s*(union|except|intersect)\b\s*(all|distinct)?/i, " "); }
    return { sh: s, orig: o };
  });
}
interface K1Cte { cols: string[] | null; bodyOrig: string; bodyShadow: string }
// WITH name[(cols)] AS (body), … — parsing with parenthesis counting (nested subqueries are handled correctly).
function k1ParseCtes(origQ: string): Map<string, K1Cte> {
  const map = new Map<string, K1Cte>();
  try {
    const orig = String(origQ || "");
    const sh = shadowSql(orig);
    const m = /^\s*with\b/i.exec(sh);
    if (!m) return map;
    let i = m.index + m[0].length;
    const mr = /^\s*recursive\b/i.exec(sh.slice(i, i + 12));
    if (mr) i += mr[0].length;
    for (let guard = 0; guard < 32; guard++) {
      const mn = /^\s*([A-Za-z_]\w*)/.exec(sh.slice(i, i + 80));
      if (!mn) break;
      const name = mn[1].toLowerCase();
      i += mn[0].length;
      let cols: string[] | null = null;
      if (sh[i] === "(") {
        let d = 0, j = i;
        while (j < sh.length) { if (sh[j] === "(") d++; else if (sh[j] === ")") { d--; if (d === 0) break; } j++; }
        if (j >= sh.length) break;
        const inside = sh.slice(i + 1, j);
        if (!/\bselect\b/i.test(inside)) { cols = inside.split(",").map(s => s.trim().toLowerCase()).filter(Boolean); i = j + 1; }
      }
      const ma = /^\s*as\s*\(/i.exec(sh.slice(i, i + 12));
      if (!ma) break;
      i += ma[0].length - 1; // at the opening parenthesis of the body
      let d = 0, j = i;
      while (j < sh.length) { if (sh[j] === "(") d++; else if (sh[j] === ")") { d--; if (d === 0) break; } j++; }
      if (j >= sh.length) break;
      map.set(name, { cols, bodyOrig: orig.slice(i + 1, j), bodyShadow: sh.slice(i + 1, j) });
      i = j + 1;
      const mc = /^\s*,/.exec(sh.slice(i, i + 8));
      if (mc) { i += mc[0].length; continue; }
      break;
    }
  } catch { /* unknown — the caller behaves as before */ }
  return map;
}
interface K1Src { kind: "table" | "cte" | "sub"; table: string; alias: string | null; subOrig: string; subShadow: string }
// Sources of the FROM clause: tables, CTE names, subqueries (with aliases).
function k1FromSources(shFrom: string, origFrom: string): K1Src[] {
  const out: K1Src[] = [];
  try {
    const cuts: number[] = [0];
    let depth = 0;
    const low = shFrom.toLowerCase();
    for (let i = 0; i < shFrom.length; i++) {
      const c = shFrom[i];
      if (c === "(") depth++;
      else if (c === ")") depth = Math.max(0, depth - 1);
      else if (depth === 0) {
        if (c === ",") { cuts.push(i); cuts.push(i + 1); }
        else if (low.startsWith("join", i) && !k1IsWordChar(shFrom[i - 1] || " ") && !k1IsWordChar(shFrom[i + 4] || " ")) {
          cuts.push(i); cuts.push(i + 4); i += 3;
        }
      }
    }
    cuts.push(shFrom.length);
    const parts: [number, number][] = [];
    for (let k = 0; k + 1 < cuts.length; k += 2) parts.push([cuts[k], cuts[k + 1]]);
    for (const [a, b] of parts) {
      let s = shFrom.slice(a, b).replace(/\s+(left|right|inner|outer|cross|full|natural)\s*$/i, " ").trim();
      let o = origFrom.slice(a, b);
      if (!s) continue;
      const anchor = s.search(/\(/);
      const headM = /^\s*([A-Za-z_]\w*)/.exec(s);
      if (anchor >= 0 && (!headM || anchor < (headM.index + headM[0].length))) {
        const st = a + anchor;
        let d = 0, j = st;
        while (j < shFrom.length) { if (shFrom[j] === "(") d++; else if (shFrom[j] === ")") { d--; if (d === 0) break; } j++; }
        if (j >= shFrom.length) continue;
        const rest = shFrom.slice(j + 1, b);
        const am = /(?:^|\s)(?:as\s+)?([A-Za-z_]\w*)\s*$/i.exec(rest);
        const alias = am && !K1_RESERVED.has(am[1].toLowerCase()) ? am[1].toLowerCase() : null;
        out.push({ kind: "sub", table: "", alias, subOrig: origFrom.slice(st + 1, j), subShadow: shFrom.slice(st + 1, j) });
        void o;
      } else if (headM) {
        const table = headM[1].toLowerCase();
        if (K1_RESERVED.has(table)) continue;
        const rest = s.slice(headM.index + headM[0].length);
        const am = /^\s+(?:as\s+)?([A-Za-z_]\w*)\s*/i.exec(rest);
        const alias = am && !K1_RESERVED.has(am[1].toLowerCase()) ? am[1].toLowerCase() : null;
        out.push({ kind: "table", table, alias, subOrig: "", subShadow: "" });
      }
    }
  } catch { /* ignore — the caller treats it as unknown */ }
  return out;
}
// End of the FROM clause: WHERE/GROUP/ORDER/LIMIT/…/end at depth 0.
function k1FromEnd(sh: string, fromIdx: number): number {
  let depth = 0;
  const low = sh.toLowerCase();
  const stop = ["where", "group", "order", "limit", "offset", "having", "window", "union", "except", "intersect", "values", "returning"];
  for (let i = fromIdx + 4; i < sh.length; i++) {
    const c = sh[i];
    if (c === "(") depth++;
    else if (c === ")") { if (depth === 0) return i; depth--; }
    else if (depth === 0) {
      for (const w of stop) {
        if (low.startsWith(w, i) && !k1IsWordChar(sh[i - 1] || " ") && !k1IsWordChar(sh[i + w.length] || " ")) return i;
      }
      if (c === ";") return i;
    }
  }
  return sh.length;
}
// Origin of the output column outName in the query (aliases/CTE/UNION are accounted for).
function k1ProvOf(origQ: string, outName: string, ctes?: Map<string, K1Cte>, depth = 0, posIndex = -1): K1ProvRes {
  const unk: K1ProvRes = { prov: "unknown", table: null, col: null };
  try {
    if (depth > K1_MAX_DEPTH) return unk;
    const target = String(outName || "").toLowerCase();
    if (!target) return unk;
    const orig = String(origQ || "");
    const sh = shadowSql(orig);
    const cmap = ctes ?? k1ParseCtes(orig);
    const branches = k1SplitBranches(sh, orig);
    if (branches.length > 1) {
      // UNION: first branch — by name, the rest — positionally; forged in any branch = forged.
      let idx = posIndex;
      const first = k1ProvBranch(branches[0].orig, branches[0].sh, target, cmap, depth, -1);
      if (idx < 0) idx = first.index;
      let worst: K1Prov = first.res.prov;
      const bt = first.res.table, bc = first.res.col;
      for (let k = 1; k < branches.length; k++) {
        const r = k1ProvBranch(branches[k].orig, branches[k].sh, target, cmap, depth, idx);
        if (r.res.prov === "forged") worst = "forged";
        else if (r.res.prov === "unknown" && worst === "table-col") worst = "unknown";
      }
      return { prov: worst, table: worst === "table-col" ? bt : null, col: worst === "table-col" ? bc : null };
    }
    const r = k1ProvBranch(orig, sh, target, cmap, depth, posIndex);
    return r.res;
  } catch { return unk; }
}
function k1ProvBranch(bOrig: string, bSh: string, target: string, cmap: Map<string, K1Cte>, depth: number, pos: number): { res: K1ProvRes; index: number } {
  const unk = { res: { prov: "unknown" as K1Prov, table: null as string | null, col: null as string | null }, index: -1 };
  try {
    const r = k1OuterSelectRange(bSh);
    if (!r) return unk;
    let listSh = r.from >= 0 ? bSh.slice(r.sel + 6, r.from) : bSh.slice(r.sel + 6);
    let listOrig = r.from >= 0 ? bOrig.slice(r.sel + 6, r.from) : bOrig.slice(r.sel + 6);
    // DISTINCT/ALL — not an expression, strip the prefix (an honest SELECT DISTINCT does not break).
    listSh = listSh.replace(/^\s*(distinct|all)\b/i, " ");
    listOrig = listOrig.replace(/^\s*(distinct|all)\b/i, " ");
    const gaps = k1SplitTopRanges(listSh, 0, listSh.length);
    const items = gaps.map(([a, b2]) => ({ sh: listSh.slice(a, b2), orig: listOrig.slice(a, b2) }));
    // output name of each item: AS alias, else the bare name, else null
    const outNames = items.map(it => {
      const m = /\s+as\s+([A-Za-z_]\w*)\s*$/i.exec(it.sh);
      if (m) return m[1].toLowerCase();
      const e = it.sh.trim();
      const bm = /^([A-Za-z_]\w*\.)?([A-Za-z_]\w*)$/.exec(e);
      if (bm) return bm[2].toLowerCase();
      if (/^\s*\*\s*$/.test(e) || /^[A-Za-z_]\w*\.\*\s*$/.test(e)) return "*";
      return null;
    });
    let ti = pos >= 0 ? pos : outNames.findIndex(n => n === target);
    if (ti < 0 || ti >= items.length) {
      // `*` covers any name — resolve through the sources
      const starIdx = outNames.findIndex(n => n === "*");
      if (starIdx < 0) return unk;
      ti = starIdx;
    }
    const item = items[ti];
    const exprSh = item.sh.replace(/\s+as\s+[A-Za-z_]\w*\s*$/i, " ").trim();
    const exprOrig = item.orig.replace(/\s+as\s+[A-Za-z_]\w*\s*$/i, " ").trim();
    const isStarOut = outNames[ti] === "*" && outNames[ti] !== target;
    // FROM sources (for SELECT without FROM — only literals/expressions)
    let srcs: K1Src[] = [];
    if (r.from >= 0) {
      const fe = k1FromEnd(bSh, r.from);
      srcs = k1FromSources(bSh.slice(r.from + 4, fe), bOrig.slice(r.from + 4, fe));
      for (const s of srcs) if (s.kind === "table" && cmap.has(s.table) && !s.alias) s.kind = "cte";
      for (const s of srcs) if (s.kind === "table" && s.alias && cmap.has(s.alias)) { /* table alias — not a CTE */ }
    }
    const byAlias = (a: string | null): K1Src | null => {
      if (!a) return null;
      const t = a.toLowerCase();
      for (const s of srcs) if (s.alias === t) return s;
      for (const s of srcs) if (!s.alias && ((s.kind === "table" && s.table === t) || (s.kind === "cte" && s.table === t))) return s;
      return null;
    };
    // star: the name is taken from the sources
    if (/^\s*\*\s*$/.test(exprSh) || /^[A-Za-z_]\w*\.\*\s*$/.test(exprSh)) {
      const qm = /^([A-Za-z_]\w*)\.\*\s*$/.exec(exprSh);
      const scope: K1Src[] = qm ? (byAlias(qm[1]) ? [byAlias(qm[1])!] : []) : srcs;
      if (!scope.length) return unk;
      let worst: K1Prov = "table-col";
      let bt: string | null = null;
      for (const s of scope) {
        const rr = k1ResolveInSrc(s, target, cmap, depth);
        if (rr.prov === "forged") { worst = "forged"; break; }
        if (rr.prov === "unknown") worst = "unknown";
        else if (bt === null) bt = rr.table;
      }
      return { res: worst === "table-col" ? { prov: worst, table: bt, col: target } : { prov: worst, table: null, col: null }, index: ti };
    }
    // bare column [t.]col
    const bm = /^([A-Za-z_]\w*\.)?([A-Za-z_]\w*)$/.exec(exprSh);
    if (bm) {
      const qual = bm[1] ? bm[1].slice(0, -1).toLowerCase() : null;
      const col = bm[2].toLowerCase();
      if (r.from < 0) return unk; // column without a source
      if (qual) {
        const s = byAlias(qual);
        if (!s) return unk;
        return { res: k1ResolveInSrc(s, col, cmap, depth), index: ti };
      }
      // without a qualifier: the first source that provides the column
      let seenUnknown = false;
      for (const s of srcs) {
        const rr = k1ResolveInSrc(s, col, cmap, depth);
        if (rr.prov === "table-col" || rr.prov === "forged") return { res: rr, index: ti };
        if (rr.prov === "unknown") seenUnknown = true;
      }
      void seenUnknown;
      return unk;
    }
    // literal (a quote in the original) or number/NULL → forged signature
    const eo = exprOrig.trim();
    if (/^['"`]/.test(eo) || /^-?\d+(\.\d+)?$/.test(exprSh) || /^(null|true|false)\b/i.test(exprSh)) {
      void isStarOut;
      return { res: { prov: "forged", table: null, col: null }, index: ti };
    }
    // any other expression (functions, arithmetic, subqueries) — not a DB row
    return { res: { prov: "forged", table: null, col: null }, index: ti };
  } catch { return unk; }
}
// Resolve column col inside a source: base table / CTE / subquery.
function k1ResolveInSrc(s: K1Src, col: string, cmap: Map<string, K1Cte>, depth: number): K1ProvRes {
  const unk: K1ProvRes = { prov: "unknown", table: null, col: null };
  try {
    if (s.kind === "table") {
      if (cmap.has(s.table) && !s.alias) return k1ResolveCte(cmap.get(s.table)!, col, cmap, depth);
      return { prov: "table-col", table: s.table, col };
    }
    if (s.kind === "cte") {
      const c = cmap.get(s.table);
      if (!c) return unk;
      return k1ResolveCte(c, col, cmap, depth);
    }
    // subquery: look for output column col inside
    const inner = k1ProvOf(s.subOrig, col, cmap, depth + 1);
    if (inner.prov === "table-col") return inner;
    return inner;
  } catch { return unk; }
}
function k1ResolveCte(c: K1Cte, col: string, cmap: Map<string, K1Cte>, depth: number): K1ProvRes {
  const unk: K1ProvRes = { prov: "unknown", table: null, col: null };
  try {
    if (c.cols && c.cols.length) {
      const idx = c.cols.findIndex(x => x === col);
      if (idx < 0) return unk; // the column is not in the CTE list
      return k1ProvOf(c.bodyOrig, "__k1pos__", cmap, depth + 1, idx);
    }
    return k1ProvOf(c.bodyOrig, col, cmap, depth + 1);
  } catch { return unk; }
}
// Effective id key of the output, aliases accounted for: an explicit id alias is checked,
// a hidden one (id AS myid) is found by origin; a literal/expression id = forgery.
// H1 (L1): return the source table of id (idTable) so that ground truth compares
// id is checked only against its own source table.
function k1ResolveIdKey(rows: Row[], query: string): { idKey: string | null; forged: boolean; idTable: string | null } {
  try {
    if (!rows.length) return { idKey: null, forged: false, idTable: null };
    const keys = Object.keys(rows[0] || {});
    const low = keys.map(k => String(k).toLowerCase());
    const j2 = j2FindKeys(rows);
    if (j2.idKey) {
      const p = k1ProvOf(query, j2.idKey);
      if (p.prov === "forged") return { idKey: j2.idKey, forged: true, idTable: null };
      // H1: table-col from an attribution table — remember the source; otherwise null (pooled, fail-closed).
      const t = (p.prov === "table-col" && p.table && K1_ATTR_TABLES.has(p.table)) ? p.table : null;
      return { idKey: j2.idKey, forged: false, idTable: t };
    }
    // hidden id: the output column is a direct id/rowid column of an attribution table
    for (let i = 0; i < keys.length; i++) {
      if (j2.nameKey === keys[i] || j2.sidKey === keys[i]) continue;
      const p = k1ProvOf(query, keys[i]);
      void low;
      if (p.prov === "table-col" && p.table && K1_ATTR_TABLES.has(p.table) && p.col && K1_ID_COLS.has(p.col)) {
        return { idKey: keys[i], forged: false, idTable: p.table };
      }
      if (p.prov === "forged" && p.table === null && K1_ID_COLS.has(String(keys[i]).toLowerCase())) {
        return { idKey: keys[i], forged: true, idTable: null };
      }
    }
    return { idKey: null, forged: false, idTable: null };
  } catch { return { idKey: j2FindKeys(rows).idKey, forged: false, idTable: null }; }
}

// ========== H3: guardH3Limits + validateH3SessionName + isH3Heavy ==========
// Express estimate of heaviness BEFORE execution (only over shadow, without data access):
// - recursive CTE (WITH RECURSIVE) → refusal;
// - deep OFFSET (> H3_OFFSET_CAP) → refusal;
// - COUNT(*)/aggregate over a large table (messages/messages_fts) without a trailing
//   LIMIT in the query text → refusal (the outer LIMIT from applyAutoLimit does not save an aggregate).
// V3-1: SQLite executes a self-referencing CTE as recursive EVEN WITHOUT the word RECURSIVE
// (WITH c(x) AS (SELECT 1 UNION ALL SELECT x+1 FROM c) SELECT count(*) FROM c hangs forever,
// while the WITH RECURSIVE variant was already rejected by the gate). Therefore the CTE name from k1ParseCtes is looked up in
// ITS OWN body: a reference in a source position (FROM/JOIN). A mere occurrence of the word in the body
// is not enough — a CTE with an alias/column of the same name (SELECT 1 AS c) is not recursive.
// Quoted forms ("c", `c`, [c]) are erased by shadow as literals, so they are checked
// against the original body; this prevents hiding a self-reference in quotes.
function h3CteSelfRef(name: string, cte: K1Cte): boolean {
  const low = name.toLowerCase();
  const isWord = (ch: string): boolean => /[A-Za-z0-9_$]/.test(ch);
  const matchParen = (s: string, at: number): number => {
    let d = 0;
    for (let j = at; j < s.length; j++) {
      if (s[j] === "(") d++;
      else if (s[j] === ")") { d--; if (d === 0) return j; }
    }
    return -1;
  };
  // CTE name in a source position. The bare form is compared against shadow; the quoted one ("c", `c`, [c]) is
  // masked as a literal there, so it is checked against the original AT THE SAME position (lengths match).
  const isNameAt = (sh: string, or: string, at: number): boolean => {
    if (sh[at] === " ") {
      const q = or[at];
      if (q !== '"' && q !== "`" && q !== "[") return false;
      const e = or.indexOf(q === "[" ? "]" : q, at + 1);
      return e > at && or.slice(at + 1, e).toLowerCase() === low;
    }
    const tm = /^[A-Za-z_]\w*/.exec(sh.slice(at));
    return !!tm && tm[0].toLowerCase() === low;
  };
  // List of sources of the FROM clause (or of the parenthesised content): elements are separated by comma/JOIN at
  // depth 0. A reference in an element position after ANY number of brackets is a self-reference: SQLite executes
  // this even without the word RECURSIVE (the input hangs on real execution). An element alias is not counted as a name:
  // for `t AS c` the first token is t.
  const listSelfRef = (sh: string, or: string, depth: number): boolean => {
    if (depth > 10) return false;
    const parts: [number, number][] = [];
    let start = 0, d = 0;
    const lowSh = sh.toLowerCase();
    for (let i = 0; i < sh.length; i++) {
      const c = sh[i];
      if (c === "(") d++;
      else if (c === ")") d = Math.max(0, d - 1);
      else if (d === 0) {
        if (c === ",") { parts.push([start, i]); start = i + 1; }
        else if (lowSh.startsWith("join", i) && !isWord(sh[i - 1] || " ") && !isWord(sh[i + 4] || " ")) {
          parts.push([start, i]); start = i + 4; i += 3;
        }
      }
    }
    parts.push([start, sh.length]);
    for (const [a, b] of parts) {
      let i = a;
      while (i < b && sh[i] === " " && or[i] === " ") i++;
      if (i >= b) continue;
      if (sh[i] === "(") {
        const close = matchParen(sh, i);
        if (close < 0 || close >= b) continue;
        if (listSelfRef(sh.slice(i + 1, close), or.slice(i + 1, close), depth + 1)) return true;
        continue;
      }
      if (isNameAt(sh, or, i)) return true;
    }
    return false;
  };
  const scanFroms = (sh: string, or: string, depth: number): boolean => {
    if (depth > 10) return false;
    const lowSh = sh.toLowerCase();
    for (let i = 0; i < sh.length; i++) {
      if (!lowSh.startsWith("from", i)) continue;
      if (isWord(sh[i - 1] || " ") || isWord(sh[i + 4] || " ")) continue;
      const end = k1FromEnd(sh, i);
      if (listSelfRef(sh.slice(i + 4, end), or.slice(i + 4, end), depth + 1)) return true;
    }
    return false;
  };
  return scanFroms(cte.bodyShadow, cte.bodyOrig, 0);
}
function h3HasSelfReferencingCte(origQ: string): boolean {
  try {
    for (const [name, cte] of k1ParseCtes(origQ)) if (h3CteSelfRef(name, cte)) return true;
  } catch { /* parsing failed -> old behaviour (literal RECURSIVE only) */ }
  return false;
}
// V3-3: allocating builtins with a LARGE constant argument: hex(zeroblob(500000000))
// eats gigabytes of RSS, and sql.js is synchronous and an allocation cannot be interrupted. Threshold 10 MB:
// legitimate zeroblob(16)/randomblob(8)/printf('%05d') pass.
// hex/quote/unhex are covered transitively (their danger = the argument size), but a direct
// large literal inside them is rejected too. An expression argument (zeroblob(n*1e6))
// is statically unprovable — a residual risk noted by the audit.
const H3_BIG_ALLOC_BYTES = 10_000_000;
// V3-3: EVERY numeric token is parsed, not just the first: the previous exec() saw only the first
// number, so zeroblob(1*1000000000) and zeroblob(9e6+2e6) passed. The token understands
// `_` separators (10_000_000), hex (0x3B9ACA00 via BigInt) and exponent (5e8).
// Everything is nested inside the function deliberately: test suites cut declarations one by one,
// and a separate helper next to h3BigNumIn would be undefined in their scope.
function h3BigNumIn(s: string): boolean {
  const NUM = "0x[0-9a-fA-F](?:_?[0-9a-fA-F])*|\\d[\\d_]*(?:\\.\\d[\\d_]*)?(?:[eE][+-]?\\d+)?";
  const val = (tok: string): number | null => {
    try {
      if (/^0x/i.test(tok)) return Number(BigInt(tok.replace(/_/g, "")));
      const v = Number(tok.replace(/_/g, ""));
      return Number.isFinite(v) ? v : null;
    } catch { return null; }
  };
  const src = String(s || "");
  // 1. Any single token above the threshold.
  const tokRe = new RegExp(NUM, "g");
  let m: RegExpExecArray | null;
  while ((m = tokRe.exec(src)) !== null) {
    const v = val(m[0]);
    if (v !== null && v >= H3_BIG_ALLOC_BYTES) return true;
  }
  // 2. A simple arithmetic expression (numbers only, + - * / % and parentheses) is evaluated:
  //    for 1000000*1000 and 9e6+2e6 no single token is large, but the value is huge. If the
  //    expression contains an identifier/function, it is unprovable and remains a residual risk.
  const parts: string[] = [];
  const allRe = new RegExp(NUM + "|[()+\\-*/%]", "g");
  let pos = 0;
  while ((m = allRe.exec(src)) !== null) {
    if (/\S/.test(src.slice(pos, m.index))) return false; // foreign character: expression unprovable
    parts.push(m[0]);
    pos = m.index + m[0].length;
  }
  if (/\S/.test(src.slice(pos)) || parts.length === 0) return false;
  let i = 0;
  const primary = (): number | null => {
    const t = parts[i];
    if (t === "(") { i++; const v = expr(); if (v === null || parts[i] !== ")") return null; i++; return v; }
    if (t === undefined) return null;
    const v = val(t);
    if (v === null) return null;
    i++; return v;
  };
  const unary = (): number | null => {
    const t = parts[i];
    if (t === "+" || t === "-") { i++; const v = unary(); return v === null ? null : (t === "-" ? -v : v); }
    return primary();
  };
  const term = (): number | null => {
    let v = unary();
    if (v === null) return null;
    for (;;) {
      const t = parts[i];
      if (t !== "*" && t !== "/" && t !== "%") return v;
      i++;
      const r = unary();
      if (r === null) return null;
      v = t === "*" ? v * r : t === "/" ? v / r : v % r;
    }
  };
  const expr = (): number | null => {
    let v = term();
    if (v === null) return null;
    for (;;) {
      const t = parts[i];
      if (t !== "+" && t !== "-") return v;
      i++;
      const r = term();
      if (r === null) return null;
      v = t === "+" ? v + r : v - r;
    }
  };
  const out = expr();
  return i === parts.length && out !== null && Math.abs(out) >= H3_BIG_ALLOC_BYTES;
}
function h3HasBigAlloc(shadowLower: string, origQ?: string): boolean {
  const sh = String(shadowLower || "");
  // V3-3: the argument is taken up to the MATCHING parenthesis (nesting-aware), not the first 48 characters:
  // otherwise a large number at the tail of a long argument did not get into the scanning window.
  const scanCall = (fnRe: RegExp): boolean => {
    let m: RegExpExecArray | null;
    while ((m = fnRe.exec(sh)) !== null) {
      const start = m.index + m[0].length;
      let d = 1, j = start;
      while (j < sh.length && d > 0) { const c = sh[j]; if (c === "(") d++; else if (c === ")") d--; j++; }
      if (h3BigNumIn(sh.slice(start, d === 0 ? j - 1 : j))) return true;
    }
    return false;
  };
  if (scanCall(/\b(zeroblob|randomblob)\s*\(/gi)) return true;
  // printf is checked on comment-free text (the format literal is erased by shadow entirely).
  const src = origQ !== undefined ? stripSqlComments(String(origQ || "")) : sh;
  const pm = /\bprintf\s*\(\s*'([^']*)'/gi;
  let m: RegExpExecArray | null;
  while ((m = pm.exec(src)) !== null) {
    const fmt = m[1];
    for (const d of fmt.match(/\d+/g) || []) if (Number(d) >= H3_BIG_ALLOC_BYTES) return true;
    // V3-3: '*' takes width/precision from a NUMERIC argument: printf('%*d', 1000000000, 1)
    // allocates as much as '%1000000000d', even though there are no large digits in the format.
    if (fmt.indexOf("*") >= 0) {
      // Arguments go up to the MATCHING call parenthesis; strings are taken into account so that ')' inside a literal
      // or a nested call does not cut the parse short.
      const open = src.indexOf("(", m.index);
      let d = 0, end = src.length, q: string | null = null;
      for (let j = open; open >= 0 && j < src.length; j++) {
        const ch = src[j];
        if (q) { if (ch === q) q = null; continue; }
        if (ch === "'" || ch === '"' || ch === "`") { q = ch; continue; }
        if (ch === "(") d++;
        else if (ch === ")") { d--; if (d === 0) { end = j; break; } }
      }
      // M2: string literals of arguments are not numbers: printf('%*s', 5, '10000000') does not allocate
      // 10 MB, even though the digits in the %s value are large. A number hidden in quotes IN THE WIDTH POSITION
      // ('%*d', '1000000000', 1) remains a residual risk — as does an expression argument above.
      const noStrings = (t: string): string => {
        let out = "", q: string | null = null;
        for (let j = 0; j < t.length; j++) {
          const ch = t[j];
          if (q) {
            if (ch === q) { if (t[j + 1] === q) j++; else q = null; }
            out += " "; continue;
          }
          if (ch === "'" || ch === '"' || ch === "`") { q = ch; out += " "; continue; }
          out += ch;
        }
        return out;
      };
      if (open >= 0 && h3BigNumIn(noStrings(src.slice(open + 1, end)))) return true;
    }
  }
  if (scanCall(/\b(hex|unhex|quote)\s*\(/gi)) return true;
  return false;
}
function isH3Heavy(query: string, shadowLower?: string): { heavy: boolean; reason?: string } {
  const q = String(query || "");
  const sh = String(shadowLower ?? shadowSql(q).toLowerCase()).toLowerCase();
  if (/\bwith\s+recursive\b/.test(sh)) return { heavy: true, reason: "recursive-CTE" };
  if (h3HasSelfReferencingCte(q)) return { heavy: true, reason: "recursive-CTE" };
  if (h3HasBigAlloc(sh, q)) return { heavy: true, reason: "alloc-heavy" };
  return { heavy: false };
}
function guardH3Limits(query: string): { ok: boolean; reason?: string; offset?: number; cap?: number } {
  const q = String(query || "");
  const sh = shadowSql(q);
  const shLower = sh.toLowerCase();
  // H3: recursive CTE / large allocation — obviously heavy → refuse.
  const heavy = isH3Heavy(q, shLower);
  if (heavy.heavy) return { ok: false, reason: heavy.reason === "alloc-heavy" ? "h3-alloc-heavy" : "h3-recursive-CTE" };
  // H3: OFFSET-cap — parse the trailing top-level LIMIT/OFFSET (the same grammar as in applyAutoLimit).
  const m = sh.match(/(?:\bLIMIT\s+(\d+)(?:\s*,\s*(\d+)|\s+\bOFFSET\s+(\d+))?|\bOFFSET\s+(\d+))\s*$/i);
  let offset = 0;
  if (m) {
    const toN = (v: string | undefined): number => {
      if (v === undefined) return 0;
      const n = parseInt(v, 10);
      return Number.isFinite(n) ? n : 0;
    };
    if (m[1] !== undefined) {
      if (m[2] !== undefined) offset = toN(m[1]); // LIMIT off, cnt
      else if (m[3] !== undefined) offset = toN(m[3]); // LIMIT cnt OFFSET off
    } else if (m[4] !== undefined) offset = toN(m[4]); // bare OFFSET
  }
  if (offset > H3_OFFSET_CAP) return { ok: false, reason: "h3-deep-offset", offset };
  // H3: COUNT(*)/aggregate over a large table without LIMIT in the text → refusal (express estimate).
  // guardAggregate already rejected aggregates without a session filter; here we finish off even
  // filtered heavy aggregates without LIMIT (full scan) — we require LIMIT.
  if (isAggregateQuery(shLower) && targetsLargeTable(shLower) && !/\blimit\b/i.test(sh)) {
    return { ok: false, reason: "h3-aggregate-no-limit", offset };
  }
  // V3-2: cross product over a large table + ORDER BY. ORDER BY without an index forces
  // SQLite to materialise and sort the WHOLE product before the outer LIMIT from
  // applyAutoLimit (N=250 → 1.3 s; N≈5247 → hours). order by a.id/rowid is satisfied
  // by the scan order and with LIMIT stops early, so a "safe" ORDER BY (only
  // id/rowid terms) with LIMIT in the text is allowed; everything else is refused.
  if (targetsLargeTable(shLower) && hasMultiSource(shLower)) {
    const mo = /\border\s+by\b([\s\S]*?)(?=\blimit\b|\boffset\b|;|$)/i.exec(sh);
    if (mo) {
      const terms = mo[1].split(",").map(t => t.trim()).filter(Boolean);
      const safeOrder = terms.length > 0 && terms.every(t => /^(?:[A-Za-z_]\w*\.)?(id|rowid|oid|_rowid_)\s*(?:asc|desc)?$/i.test(t));
      const hasLimit = /\blimit\b/i.test(sh);
      if (!hasLimit || !safeOrder) return { ok: false, reason: "h3-multisource-orderby", offset };
    }
  }
  return { ok: true, offset };
}
// H3: name rule for attach/switch/new — the raw name length (trimmed, without the MEMORY_ prefix)
// is at most H3_MAX_SESSION_NAME_LEN characters. The check is BEFORE sanitizeFilename (which
// silently cuts to 100) — overly long names get an explicit refusal instead of truncation.
// Boundaries: len == 64 → ok; len == 65 → reject; len == 0 → reject (invalid name).
function validateH3SessionName(rawName: string): { ok: boolean; clean?: string; reason?: string } {
  const raw = String(rawName || "").normalize("NFC").trim();
  if (!raw) return { ok: false, reason: "h3-bad-name" };
  let s = raw.replace(/^MEMORY_/i, "");
  s = s.trim();
  if (!s) return { ok: false, reason: "h3-bad-name" };
  if (s.length > H3_MAX_SESSION_NAME_LEN) return { ok: false, reason: "h3-name-too-long" };
  const clean = sanitizeFilename(raw);
  if (!clean) return { ok: false, reason: "h3-bad-name" };
  return { ok: true, clean };
}

  // ========== 5. PLUGIN FACTORY ==========

interface SessionState {
  name: string | null;
  sessionSelectNeeded: boolean;
  sessionSelectAttempts: number;
  sessionStartInjected: boolean;
  unsavedMessages: { role: string; text: string }[];
  sessionSaved: boolean;
  detachedNotice: string | null;
  // E2: the tab was "stolen" -- cmdSwitch moved it to a foreign session by name. The target name for
  // delete is fully under the agent's control, and the names of all sessions are publicly readable via `sql`,
  // so switch must NOT COUNT as proof of ownership. Set only by cmdSwitch,
  // cleared only by cmdAttach.
  stolen: boolean;
  // D3: the session this tab ADOPTED (attach with the --adopt flag): the data was in the DB,
  // but no one had a row in bindings. Such a binding gives the right to WORK with the session, but
  // does not give the right to DELETE it: the right to irreversible destruction always requires its second
  // factor (--force + --confirm with the full name). Set only by cmdAttach, cleared also by it,
  // on a normal binding; cmdSwitch resets it.
  adopted: boolean;
  // B (v9.4): the ORIGIN OF THE NAME, not of the binding to it. Set ONLY by cmdNew: the name the
  // tab created itself is its own work, and the right to delete it requires neither flags nor
  // confirmations. Everything else (attach to an existing name, switch, orphaned) is work
  // imposed from outside, even if the data looks "own". The field lives in tab memory and survives
  // a restart only as the durable marker `ownprov:v1:<name> = own|<sid>`, which
  // cmdNew writes in its own transaction; therefore the ownership check reads BOTH sources, not only
  // this one (otherwise a restart would be a bypass — exactly the defect F10/F11 closed for adopt).
  ownedName: string;
}

// E8: the outcome of saving. Previously saveCurrentSessionInner returned a boolean, and a persist-
// failed refusal was INDISTINGUISHABLE from "nothing to save": deletion continued, and lost
// messages were not even warned about. Now the refusal has its own value.
const SAVE_OUTCOME = {
  saved: "saved",
  nothing: "nothing-to-save",
  blockedPersistFailed: "blocked:persist-failed",
} as const;

export default (async (ctx: PluginInput) => {
  const directory = (ctx as any).directory || process.cwd();
  loadConfig(directory);
  ensureDir(getMemoriesDirV5(directory));
  ensureDir(getDbDir(directory));
  // E6: pick up dumps left staged due to a crash BEFORE any DB work.
  try { reconcileStagedDumps(directory); } catch (e) { diagLog("startup: reconcileStagedDumps failed " + errMsg(e).slice(0, 80)); }

  let SQL: any;
  try { SQL = await initSqlJsFts5(); }
  catch (e) { console.error("memories-v9: sql.js init failed", e); throw e; }

  const toastFn = async (title: string, message: string, variant: string) => {
    try { await (ctx as any).client?.tui.showToast({ body: { title, message, variant, duration: 5000 } }); } catch {}
  };
  const db = new MemDB(getDbPath(directory), SQL, toastFn);

  const sessionStates = new Map<string, SessionState>();
  const savingSessions = new Set<string>();
  // F3-1 FIX: per-sid serialize chain; F3-2: entryName capture + detached guard.
  const saveChain = new Map<string, Promise<boolean>>();
  let isDisposed = false;

  function pickExplicitSid(...cands: unknown[]): string | null {
    for (const c of cands) {
      if (typeof c !== "string") continue;
      const s = c.trim();
      if (s) return s;
    }
    return null;
  }

  // opencode brands SessionID as isStartsWith("ses") and generates it as "ses_" + <random>
  // (prefix map: {session:"ses", event:"evt", ...}). An event carries its own `id` with the
  // "evt_" prefix, so a value that does not start with "ses_" can never be a session id.
  function pickSessionSid(...cands: unknown[]): string | null {
    for (const c of cands) {
      const s = pickExplicitSid(c);
      if (s && s.startsWith("ses_")) return s;
    }
    return null;
  }

  function getOrCreateState(sid: string): SessionState {
    let s = sessionStates.get(sid);
    if (!s) {
      s = { name: null, sessionSelectNeeded: false, sessionSelectAttempts: 0, sessionStartInjected: false, unsavedMessages: [], sessionSaved: false, detachedNotice: null, stolen: false, adopted: false, ownedName: "" };
      sessionStates.set(sid, s);
    }
    return s;
  }
  // V2-6: on Windows "Foo" and "foo" address ONE MEMORY_*.md file, but in SQLite (TEXT, BINARY)
  // they are different rows: a tombstone "Foo" does not block "foo", and attach/switch/new/rename create
  // a second session on the same file. Conservatively we REJECT a case collision of the name, without changing
  // the identity of already existing sessions (fold or case migration is forbidden).
  // Returns the conflicting name or null. On non-Windows the check does not apply: there they are different files.
  // V2-6 (refinement): `ignore` excludes the current name of the session being renamed (rename Foo → foo
  // must not see Foo itself), and `origin.dbHit` distinguishes a collision with an ENTITY in the DB (refusal) and
  // a collision only with an orphaned MEMORY_*.md file (warning: the file is written with the wx
  // flag and is not overwritten, so the operation cannot be blocked forever).
  function caseCollisionName(target: string, ignore?: string | null, origin?: { dbHit: boolean }): string | null {
    if (process.platform !== "win32") return null;
    const low = String(target || "").toLowerCase();
    if (!low) return null;
    const dbCands: string[] = [];
    const fileCands: string[] = [];
    try { for (const r of db.allRaw<Row>("SELECT name FROM sessions")) dbCands.push(String((r as any)?.name ?? "")); } catch (e) { }
    try { for (const r of db.allRaw<Row>("SELECT session_name FROM bindings")) dbCands.push(String((r as any)?.session_name ?? "")); } catch (e) { }
    try { for (const r of db.allRaw<Row>("SELECT name FROM session_tombstone")) dbCands.push(String((r as any)?.name ?? "")); } catch (e) { }
    try {
      const wantExact = "MEMORY_" + target + ".md";
      const wantLow = wantExact.toLowerCase();
      for (const n of fs.readdirSync(getMemoriesDirV5(directory))) {
        if (String(n).toLowerCase() === wantLow && n !== wantExact) fileCands.push(String(n).replace(/^MEMORY_/i, "").replace(/\.md$/i, ""));
      }
    } catch (e) { }
    const match = (cands: string[], dbHit: boolean): string | null => {
      for (const c of cands) {
        if (!c || c === target) continue;
        if (ignore && c.toLowerCase() === String(ignore).toLowerCase()) continue;
        if (c.toLowerCase() === low) { if (origin) origin.dbHit = dbHit; return c; }
      }
      return null;
    };
    return match(dbCands, true) ?? match(fileCands, false);
  }
  function withCommandWrite(label: string, fn: () => void): { ok: boolean; error?: string } {
    const result = db.withWrite(label, fn);
    if (result.ok) {
      CONFIG.save++;
      diagLog("save: ok");
    }
    return result;
  }
  function getSessionList(): string[] {
    try { return db.allRaw<Row>("SELECT name FROM sessions ORDER BY name").map(r => String(r.name)); }
    catch { return []; }
  }

  // --- Branch A (MEMORY_*.md) in v9.2: the only writer is template creation on `new` ---
  // v9.1 removed all writers of MEMORY_*.md (owner directive, SPEC revision 2.1).
  // v9.2 (SPEC revision 2.4) restores ONE operation: the `new` command creates
  // a NEW file MEMORY_<name>.md via fs.writeFileSync(..., { flag: "wx" }) — exclusively,
  // that is, overwriting is physically impossible: with an existing file the kernel returns EEXIST.
  // Unconditionally forbidden: overwrite, append, rename, delete and
  // move existing MEMORY_*.md. attach/switch/delete/rename/cleanup do not create
  // or modify memory files — they only read/print the path and warn.
  // The link to branch B (SQLite) is only the file name; responsibility for orphaned
  // or renamed files lies with the initiator of the operation.
  // getSessionMdPathV5 / generateUniqueMdPath are kept: getSessionMdPathV5 is the only
  // canonical resolver of the MEMORY_*.md path (called by new, attach, switch), and it also checks
  // the directory boundaries; generateUniqueMdPath remains an alt-name hint in new.
  // The [MEMORY-FILE] injection block does NOT call them — it is built from sanitizeFilename + concatenation.

  // --- E2 saving: append-only INSERT OR IGNORE on (session_name, ext_id) ---
  // C6: early `return false` are no longer silent — every path writes diagLog;
  // transport unavailability with force additionally shows a toast to the user.
  // Legacy session_map / session_owner_history are read ONLY in migrate() read-only
  // with fallback; there are no other accesses to them in the runtime path.
  function queuedSave(sessionID: string, state: SessionState, force: boolean): Promise<boolean | string> {
    const prev = saveChain.get(sessionID) || Promise.resolve(false);
    const next = (prev.catch(() => false) as Promise<unknown>).then(() => saveCurrentSessionInner(sessionID, state, force));
    saveChain.set(sessionID, next as Promise<boolean>);
    (next as Promise<boolean>).finally(() => { if (saveChain.get(sessionID) === next) saveChain.delete(sessionID); });
    return next as Promise<boolean | string>;
  }
  async function saveCurrentSession(sessionID: string, state: SessionState, force: boolean): Promise<boolean | string> { return queuedSave(sessionID, state, force); }
  async function saveCurrentSessionInner(sessionID: string, state: SessionState, force: boolean): Promise<boolean | string> {
    const entryName = state.name;
    if (!sessionID || isDisposed) { diagLog("save: skip noid/disposed force=" + force); return false; }
    if (!state.name) { diagLog("save: skip unattached sid=" + String(sessionID).slice(0, 12)); return false; }
    if (savingSessions.has(sessionID)) { diagLog("save: skip reentry sid=" + String(sessionID).slice(0, 12)); return false; }
    // E0: in read-only — neither DB mutations nor ✅/true.
    if (db.isReadOnly()) { diagLog("save: BLOCKED read-only sid=" + String(sessionID).slice(0, 12)); return false; }
    savingSessions.add(sessionID);
    try {
      const resp: any = await (ctx as any).client?.session?.messages?.({ path: { id: sessionID } });
      if (!resp || resp.error || !resp.data) {
        diagLog("save: session.messages unavailable sid=" + String(sessionID).slice(0, 12) + " err=" + String(resp?.error || "empty").slice(0, 80));
        if (force) { try { await toastFn("⚠️ Save", "Failed to read the tab messages — history not saved.", "warning"); } catch {} }
        return false;
      }
      const arr: any[] = Array.isArray(resp.data) ? resp.data : [];
      // G3-fix (switch-misattribution, F5): snapshot the name ONCE (entryName above) —
      // re-reading state.name after await gave TOCTOU: fetching the tab history
      // + inserting under the already new name after switch ⇒ the whole history was reattributed.
      // F3-1/F3-2: staleness + detached guards on entryName.
      if (state.name !== (entryName as string)) { diagLog('save: ABORT stale-name F3-1'); return false; }
      if (state.detachedNotice) { diagLog('save: ABORT detached F3-2'); return false; }
      // Phase 0: collect candidates without DB/disk mutations.
      const items: { role: string; text: string; createdAt: string; extId: string }[] = [];
      {
        let seq = 0;
        // G3: sname — snapshot above (entryName), do NOT re-read state.name (see TOCTOU above).
        const sname0 = entryName as string;
        for (const m of arr) {
          const role = m?.info?.role;
          if (role !== "user" && role !== "assistant") continue;
          const text = (m?.parts || []).filter((p: any) => p?.type === "text" && p?.text).map((p: any) => p.text).join("\n");
          if (!String(text || "").trim()) continue;
          const createdAt = m?.info?.createdAt || m?.info?.time?.created || new Date().toISOString();
          const extId: string = m?.info?.id ? String(m.info.id) : sha1ext(sname0, role, text, String(createdAt), seq);
          seq++;
          if (!extId) { diagLog("save: reject empty ext_id (H2)"); continue; }
          items.push({ role, text, createdAt: String(createdAt), extId });
        }
      }
      // Phase 1 (E0+E1): the DB part ONLY through withWrite (transaction+persistSync).
      // G3: sname — snapshot above, do NOT re-read state.name (see TOCTOU above).
      const sname = entryName as string;
      let wrote = 0;
      if (state.name !== entryName) { diagLog('save: ABORT pre-commit stale'); return false; }
      const wr = db.withWrite("save", () => {
        // V2-11: the in-memory name could diverge from the DB binding: another process rebound
        // the name while this instance was read-only, and withWrite may have just run
        // promoteToWriter() and re-read the DB from disk. The check is placed AFTER promotion (inside
        // the closure), otherwise it would compare against a stale image. On mismatch we do not write:
        // the tab's history would go under a foreign name. A read error does not cancel the check.
        let boundName: string | null = null;
        let bindProbeErr = "";
        try {
          const bound = db.getRaw<Row>("SELECT session_name FROM bindings WHERE session_id = ?", [sessionID]);
          boundName = bound ? String((bound as any).session_name || "") : "";
        } catch (e) { boundName = null; bindProbeErr = errMsg(e).slice(0, 60); }
        // V2-11: "no row in bindings" (boundName = "") and "could not read" (boundName = null) are
        // DIFFERENT cases. The previous code skipped the check on a read error (fail-open), and the tab
        // wrote history under a name nobody had confirmed. Now a read error is a refusal.
        if (boundName === null) {
          throw new Error("binding-read-failed: " + (bindProbeErr || "no code") + " state='" + String(sname).slice(0, 40) + "'");
        }
        if (boundName !== String(sname)) {
          throw new Error("binding-mismatch: state=«" + String(sname).slice(0, 40) + "» db=«" + boundName.slice(0, 40) + "»");
        }
        // D2: the sessions row is guaranteed regardless of buffer non-emptiness.
        db.ensureSessionRow(sessionID, sname);
        for (const it of items) {
          // G3-fix (switch-misattribution, F5): save walks the full history
          // of the tab, so after switch old messages (already stored under the OLD
          // name) were inserted as duplicates under the NEW name — UNIQUE(session_name,ext_id)
          // does not deduplicate across names (ext_id is either a server id or
          // sha1(name|...), i.e. across names either the same id under a different name, or
          // a different hash of the same text). The same content under a foreign name = history, not new.
          let dup: Row | undefined;
          try { dup = db.getRaw<Row>("SELECT session_name FROM messages WHERE role = ? AND text = ? AND created_at = ? AND session_name <> ? LIMIT 1", [it.role, it.text, it.createdAt, sname]); } catch {}
          if (dup) { diagLog("save: skip cross-session duplicate text already under '" + String((dup as any).session_name).slice(0, 60) + "' (G3)"); continue; }
          let r: { changes: number; lastInsertRowid: number };
          try {
            r = db.insertMessage({ sid: sessionID, sessionName: sname, extId: it.extId, role: it.role, text: it.text, createdAt: it.createdAt });
          } catch (e) { diagLog("save: insert throw " + errMsg(e).slice(0, 100)); continue; }
          if (r.changes === 0) { diagLog("save: IGNORE ext_id=" + it.extId.slice(0, 12) + " (H1: possibly modified text, INSERT OR IGNORE swallowed it)"); continue; }
          wrote++;
        }
        if (wrote > 0) {
          try { db.runRaw("UPDATE sessions SET updated_at = datetime('now','localtime') WHERE name = ?", [sname]); } catch {}
        }
      });
      if (!wr.ok) {
        // V2-11: the DB binding diverged from the in-memory name. Writing is forbidden (the transaction is already
        // rolled back), and the tab state must reflect this, otherwise the next attempt
        // will repeat exactly the same write under a foreign name.
        // The error comes from withWrite as errMsg(e), and for an Error that is a STACK starting with
        // "Error: binding-mismatch: …", so the comparison with the start of the string (indexOf === 0)
        // NEVER matched. We look for the marker anywhere.
        const wrErr = String(wr.error || "");
        if (wrErr.indexOf("binding-mismatch") !== -1 || wrErr.indexOf("binding-read-failed") !== -1) {
          diagLog("save: ABORT binding-" + (wrErr.indexOf("binding-read-failed") !== -1 ? "read-failed" : "mismatch") + " sid=" + String(sessionID).slice(0, 12) + " " + wrErr.slice(0, 120));
          state.name = null; state.sessionSelectNeeded = true;
          state.detachedNotice = wrErr.indexOf("binding-read-failed") !== -1
            ? "could not read the tab binding in the DB (read error): use attach/switch"
            : "the tab name diverged from the DB binding: use attach/switch";
          return false;
        }
        // E8: persist-failed is NOT "nothing to save". A write refusal gets its own
        // value, otherwise the caller cannot distinguish "buffer empty" from "data not written" and
        // will calmly continue deletion, silently losing the work.
        if (String(wr.error || "") === "persist-failed") {
          diagLog("save: BLOCKED persist-failed sid=" + String(sessionID).slice(0, 12) + " — save outcome is NOT 'nothing to save'");
          return SAVE_OUTCOME.blockedPersistFailed;
        }
        diagLog("save: withWrite refused sid=" + String(sessionID).slice(0, 12) + " err=" + String(wr.error || "").slice(0, 60));
        return false;
      }
      if (wrote === 0) { state.sessionSaved = true; return false; }
      // Phase 2: REMOVED. saveCurrentSessionInner does not write MEMORY_*.md in any version.
      // Neither backfill nor .md-append. Branch B (DB) is completed above in withWrite.
      state.sessionSaved = true;
      return true;
    } catch (e) { diagLog("saveCurrentSession: ERROR " + errMsg(e).slice(0, 100)); return false; }
    finally { savingSessions.delete(sessionID); }
  }

  // --- E2 commands on bindings in BEGIN IMMEDIATE (H6) ---
  // D2/D8: attach/switch/new immediately create the sessions row (upsert),
  // so that a fresh binding without a first save survives cleanup and is visible in getSessionList.
  // E0: attach — DB mutation ONLY through withWrite.
  function cmdAttach(sid: string, rawName: string): string {
    // ---- D3: --adopt — DELIBERATE adoption of an orphaned session. The flag name is parsed BEFORE
    // the H3 check, otherwise "--adopt" would get into the session name (and it used to: attach
    // "victim --adopt" silently created a session named "victim --adopt").
    const d3raw = String(rawName || "");
    const adoptFlag = /(^|\s)--adopt(?=\s|$)/.test(d3raw);
    const d3name = d3raw.replace(/(^|\s)--adopt(?=\s|$)/g, " ").trim();
    // H3: name length limit (before sanitize truncation) — an explicit refusal instead of silent cutting.
    const h3n = validateH3SessionName(d3name);
    if (!h3n.ok) {
      if (h3n.reason === "h3-name-too-long") return "❌ Name too long (>" + H3_MAX_SESSION_NAME_LEN + " characters). Use a shorter name.";
      return "❌ Invalid name.";
    }
    const target = sanitizeFilename(d3name);
    if (!target) return "❌ Invalid name.";
    if (!sid) return "❌ Failed to determine the tab.";
    // E0: in read-only — no mutations, no ✅, no files.
    if (db.isReadOnly()) return "❌ read-only: DB busy (foreign lock), attach forbidden.";
    // E5: THE TOMBSTONE IS NOT CLEARED HERE. Previously attach/switch/new overwrote it silently, and
    // `delete X` → `attach X` from ANY tab resurrected the row, after which autosave
    // filled it. The tombstone can only be removed by a separate explicit owner command.
    try {
      if (typeof db.isSessionTombstoned === "function" && db.isSessionTombstoned(target)) {
        return "❌ Session '" + target + "' was deleted (tombstone) and cannot be re-attached — resurrection forbidden. Recovery is possible only from a .delete-dump-*.json dump manually.";
      }
    } catch (e) { diagLog("attach: tombstone probe warn " + errMsg(e).slice(0, 60)); }
    // V2-6: refusal on a case collision (see caseCollisionName). The typeof guard is needed because
    // test suites cut the command out of the file one by one and the helper is not in their scope.
    // A collision ONLY with a MEMORY_*.md file does not block: attach does not write files, and the file
    // stays as is (wx writing is possible only in new) — this is a warning in the reply.
    let caseWarn = "";
    {
      const caseInfo = { dbHit: false };
      const caseHit = typeof caseCollisionName === "function" ? caseCollisionName(target, null, caseInfo) : null;
      if (caseHit && caseInfo.dbHit) return "❌ Name '" + target + "' differs from the existing session '" + caseHit + "' only by case: on Windows this is the same MEMORY_*.md file, but in the DB they are different rows. Use the exact name '" + caseHit + "'. Nothing has been changed.";
      if (caseHit) caseWarn = "\n⚠️ The memory directory has a file with the same name in a different case ('" + caseHit + "'): on Windows this is the same MEMORY_*.md. The runtime does not overwrite or delete it.";
    }
    try {
      const bySid = db.getRaw<Row>("SELECT session_name FROM bindings WHERE session_id = ?", [sid]);
      if (bySid && String(bySid.session_name) === target) return "✅ Already attached to '" + target + "'.";
      const byName = db.getRaw<Row>("SELECT session_id FROM bindings WHERE session_name = ?", [target]);
      if (byName && String(byName.session_id) !== sid) return "❌ Session '" + target + "' is taken, use switch.";
    } catch (e) { diagLog("attach: precheck " + errMsg(e).slice(0, 80)); return "❌ attach error: " + errMsg(e).slice(0, 120); }
    // ---- D3: ORPHANED SESSION. The data exists, but NO ONE has a row in bindings — on a live database
    // this is a normal state (comment at the delete path: the largest session has no row in
    // bindings at all). That is exactly why a normal attach to such a name used to successfully MINT
    // ownership: the tab got a bindings row and a mirror, and the subsequent `delete` passed over
    // both. Legitimate recovery of an orphaned session is needed and cannot be forbidden — but
    // the decision "this is mine" must be made by a human, not by a call template, so it is moved into
    // a separate flag. A read error is a refusal, not "no data".
    let orphanData = false; let orphanProbe = "";
    try {
      if (db.getRaw<Row>("SELECT name FROM sessions WHERE name = ?", [target])) { orphanData = true; orphanProbe = "sessions"; }
      else if (Number((db.getRaw<Row>("SELECT COUNT(*) c FROM messages WHERE session_name = ?", [target]) as any)?.c ?? 0) > 0) { orphanData = true; orphanProbe = "messages"; }
    } catch (e) {
      diagLog("attach: orphan probe FAILED target='" + target + "' err=" + errMsg(e).slice(0, 80));
      return "❌ attach error: failed to check whether '" + target + "' is attached by someone else (" + errMsg(e).slice(0, 100) + "). Binding aborted.";
    }
    if (orphanData && !adoptFlag) {
      diagLog("attach: REFUSED orphan without --adopt target='" + target + "' data=" + (orphanProbe || "?"));
      return "❌ Session '" + target + "' is not attached to any tab: the DB has data (" + (orphanProbe || "present") + "), but there is no bindings row — this is an orphaned session. A normal attach to it is forbidden: a binding without an explicit decision would give the tab the right to delete a foreign session. If the session is really yours and orphaned — repeat deliberately: attach " + target + " --adopt. Nothing changed.";
    }
    const wr = withCommandWrite("attach", () => {
      db.ensureSessionRow(sid, target);
      db.runRaw("DELETE FROM bindings WHERE session_id = ?", [sid]);
      db.runRaw("INSERT INTO bindings(session_id, session_name) VALUES(?, ?)", [sid, target]);
      // F10/F11: DURABLE OWNERSHIP PROVENANCE, in the SAME transaction as the binding it
      // describes. `stolen`/`adopted` are SessionState fields: a restart drops the whole state
      // map, and startup rehydrates only the NAME from `bindings`. That is why the marker has
      // to live in `_meta` -- a table v9 already creates for schema_v8_done, so no migration and
      // no schema change is involved. One row per session NAME (bindings.session_name is
      // UNIQUE, so a name has exactly one binding and exactly one provenance record), and the
      // value carries the KIND: adopt | steal | plain. Written inside the closure on purpose:
      // a provenance row that can outlive its binding -- or vice versa -- is the same
      // desynchronisation E7 was closed for, one table over.
      //
      // V2-4: `own|<sid>` is not overwritten. This is PROOF OF NAME PROVENANCE, not a description of
      // the binding: a repeated attach (even of the same tab to its own name) turned own|my sid
      // into plain|my sid and destroyed the durable proof of ownership. cmdSwitch already keeps
      // own; now attach is consistent with it. An unreadable label is not overwritten either: unknown
      // does not mean "absent".
      let attachKeepOwn = false;
      try {
        const prevProv = db.getRaw<Row>("SELECT v FROM _meta WHERE k = ?", ["ownprov:v1:" + target]);
        attachKeepOwn = String((prevProv as any)?.v || "").split("|")[0] === "own";
      } catch (e) {
        attachKeepOwn = true;
      }
      if (!attachKeepOwn) db.runRaw("INSERT OR REPLACE INTO _meta (k, v) VALUES (?, ?)", ["ownprov:v1:" + target, (orphanData ? "adopt" : "plain") + "|" + sid]);
    });
    // F14: the refusal names both the reason and the fact. `persist-failed` stays in the text — it is used
    // to judge that the write did not happen; the reason is appended AFTER it and only if
    // MemDB actually knows it.
    if (!wr.ok) return "❌ attach error: " + (wr.error || "persist-failed").slice(0, 120) + (typeof db.persistFailHint === "function" && db.persistFailHint() ? " [" + db.persistFailHint().slice(0, 80) + "]" : "");
    // v9.2: the memory file is NOT created — only reading/checking existence.
    const st = getOrCreateState(sid);
    // E2: attach is the only command that CLEARS the "stolen" mark. Return of ownership
    // is confirmed by binding to the session, not by switching to its name.
    // D3: adoption of an orphaned session is NOT a return of ownership. The "stolen" mark is cleared
    // only by an ORDINARY binding, so `switch <foreign>` → `detach` → `attach <foreign> --adopt`
    // no longer launders it to zero; on adoption it stays and overrides ownership.
    st.name = target; st.sessionSelectNeeded = false; st.detachedNotice = null;
    st.adopted = orphanData;
    if (!orphanData) st.stolen = false;
    // v9.2: attach does NOT create the memory file. If the file is missing — an explicit warning to the agent.
    let attachMdPath = "";
    try { attachMdPath = getSessionMdPathV5(directory, target); } catch {}
    let attachMdMissing = false;
    if (attachMdPath) { try { attachMdMissing = !fs.existsSync(attachMdPath); } catch { attachMdMissing = false; } }
    // D3: the response must DISTINGUISH two cases — an ordinary binding to a free name and adoption
    // of an orphaned session. The silent "✅ Attached" in both cases was what made the step
    // irreversible: the agent did not see what exactly it had just granted itself.
    const how = orphanData
      ? "\n⚠️ This was an ORPHANED session: the data was in the DB, but no one had a binding row. You ADOPTED it with the --adopt flag. The binding is NOT proof of ownership: such a session can be deleted only with --force --confirm " + target + "."
      : "\nBinding created anew: this name previously had neither a session nor messages.";
    return "✅ Attached to '" + target + "'." + how + (attachMdMissing
      ? "\n⚠️ Memory file '" + attachMdPath + "' NOT FOUND. It will not be created automatically — report this to the user; if needed, create it manually (e.g. with the new command under another name)."
      : "") + caseWarn;
  }
  async function cmdSwitch(sid: string, rawName: string): Promise<string> {
    // H3: name length limit (before sanitize truncation) — an explicit refusal instead of silent cutting.
    const h3sw = validateH3SessionName(rawName);
    if (!h3sw.ok) {
      if (h3sw.reason === "h3-name-too-long") return "❌ Name too long (>" + H3_MAX_SESSION_NAME_LEN + " characters). Use a shorter name.";
      return "❌ Invalid name.";
    }
    const target = sanitizeFilename(rawName);
    if (!target) return "❌ Invalid name.";
    if (!sid) return "❌ Failed to determine the tab.";
    // E0: in read-only — no steal mutations, no ✅, no files.
    if (db.isReadOnly()) return "❌ read-only: DB busy (foreign lock), switch forbidden.";
    // E12: switch MOVES to an existing session instead of creating an arbitrary name. Previously it
    // unconditionally set st.name = target, so `switch <anything>` created a name that
    // does not exist in the DB. The check goes over three independent signs, because on a live database a session
    // may have no row in sessions (the largest session has no row in bindings either).
    // A read error is a refusal, not "exists".
    let swExists = false; let swProbe = "";
    try {
      if (db.getRaw<Row>("SELECT name FROM sessions WHERE name = ?", [target])) { swExists = true; swProbe = "sessions"; }
      else if (db.getRaw<Row>("SELECT session_id FROM bindings WHERE session_name = ?", [target])) { swExists = true; swProbe = "bindings"; }
      else if (Number((db.getRaw<Row>("SELECT COUNT(*) c FROM messages WHERE session_name = ?", [target]) as any)?.c ?? 0) > 0) { swExists = true; swProbe = "messages"; }
    } catch (e) {
      diagLog("switch: existence probe FAILED target='" + target + "' err=" + errMsg(e).slice(0, 120));
      return "❌ switch error: failed to check whether '" + target + "' exists (" + errMsg(e).slice(0, 100) + "). Switching aborted.";
    }
    if (!swExists) return "❌ Session '" + target + "' not found (neither in sessions, nor in bindings, nor in messages). switch does not create sessions — use new " + target + ".";
    // E5: the tombstone is not cleared here (see cmdAttach).
    try {
      if (typeof db.isSessionTombstoned === "function" && db.isSessionTombstoned(target)) {
        return "❌ Session '" + target + "' deleted (tombstone) — resurrection forbidden. Recovery is possible only from a .delete-dump-*.json dump manually.";
      }
    } catch (e) { diagLog("switch: tombstone probe warn " + errMsg(e).slice(0, 60)); }
    // V2-6: refusal on a case collision (see caseCollisionName; typeof guard for cut-outs).
    // A collision only with a MEMORY_*.md file does not block the switch: switch does not write files.
    let caseWarn = "";
    {
      const caseInfo = { dbHit: false };
      const caseHit = typeof caseCollisionName === "function" ? caseCollisionName(target, null, caseInfo) : null;
      if (caseHit && caseInfo.dbHit) return "❌ Name '" + target + "' differs from the existing session '" + caseHit + "' only by case: on Windows this is the same MEMORY_*.md file, but in the DB they are different rows. Use the exact name '" + caseHit + "'. Nothing has been changed.";
      if (caseHit) caseWarn = "\n⚠️ The memory directory has a file with the same name in a different case ('" + caseHit + "'): on Windows this is the same MEMORY_*.md. The runtime does not overwrite or delete it.";
    }
    diagLog("switch: target exists via " + (swProbe || "?") + " target='" + target + "'");
    const st = getOrCreateState(sid);
    // steal: rewrite the binding; remove the victim's binding and reset its selection state.
    let victimSid: string | null = null;
    try {
      const row = db.getRaw<Row>("SELECT session_id FROM bindings WHERE session_name = ?", [target]);
      if (row && String(row.session_id) !== sid) victimSid = String(row.session_id);
    } catch (e) {
      // E3-fix: a silent catch{} lost the victim's work (row=null ⇒ steal without save + DELETE of the victim).
      // On a lookup error — the steal is ABORTED, bindings untouched, the victim loses no data.
      diagLog("switch: victim lookup FAILED target='" + target + "' err=" + errMsg(e).slice(0, 150) + " — steal ABORTED, bindings untouched");
      return "❌ switch error: failed to determine the owner of '" + target + "' (" + errMsg(e).slice(0, 120) + "). Steal aborted — the victim's data preserved (bindings unchanged).";
    }
    // D4: before cleanup, save the victim's unsaved work (best-effort).
    if (victimSid) {
      try {
        const vs0 = sessionStates.get(victimSid);
        if (vs0 && vs0.name) {
          const ok = await saveCurrentSession(victimSid, vs0, true);
          diagLog("switch: victim " + victimSid.slice(0, 12) + " saved wrote=" + (ok ? "1+" : "0") + " before steal '" + target + "'");
        } else {
          diagLog("switch: victim " + victimSid.slice(0, 12) + " not in memory or unattached, unsaved may be lost");
        }
      } catch (e) { diagLog("switch: victim save warn " + errMsg(e).slice(0, 100)); }
    }
    // E0: steal mutation ONLY through withWrite (transaction+persistSync inside).
    const wrSw = withCommandWrite("switch", () => {
      db.ensureSessionRow(sid, target);
      db.runRaw("DELETE FROM bindings WHERE session_id = ?", [sid]);
      db.runRaw("DELETE FROM bindings WHERE session_name = ?", [target]);
      db.runRaw("INSERT INTO bindings(session_id, session_name) VALUES(?, ?)", [sid, target]);
      // F10/F11: the durable half of the E2 marker. `st.stolen` below lives in the tab's state
      // map and is gone after a restart; the steal itself is a property of the BINDING, so it is
      // recorded next to the binding, in the same transaction. Same key namespace as cmdAttach's
      // row, so a later ordinary attach overwrites it with `plain` and a later adoption with
      // `adopt` -- the record always describes the binding that currently exists.
      //
      // G (v9.5). ONE CAVEAT, AND EXACTLY ONE: the `own|<sid>` marker is NOT OVERWRITTEN.
      //
      // Why "the record always describes the current binding" stopped being true. `own|<sid>` is
      // not a description of the binding but PROOF OF THE ORIGIN OF THE NAME, and a foreign tab moving to
      // your session does not cancel that proof: your tab still created the name.
      // A naive INSERT OR REPLACE here produced exactly the reproduced scenario:
      //   new Foo (owner)        -> prov Foo = own|ses_owner
      //   switch Foo (foreign)   -> prov Foo = steal|ses_evil   ← the proof destroyed
      //   restart + delete Foo   -> refusal, and there is NOTHING to restore `own|` with: st.ownedName lives
      //                             only in memory, the only writer of `own|` to disk is cmdNew.
      // That is, a foreign tab moving to your session irreversibly took away YOUR right to it.
      //
      // Why one cannot just "write nothing": then the theft would not get into the marker at all, and its
      // trace would disappear. So we write everything except `own`: `plain`/`adopt`/`steal` describe
      // the binding and the tab, `own` describes the name, and the conflict is resolved in favor of the proof.
      // An exposed marker and a theft cannot coexist: there is one marker per name.
      let provKeepOwn = false;
      try {
        const prevProv = db.getRaw<Row>("SELECT v FROM _meta WHERE k = ?", ["ownprov:v1:" + target]);
        provKeepOwn = String((prevProv as any)?.v || "").split("|")[0] === "own";
      } catch (e) {
        // The marker could NOT be read. Overwriting it blindly is forbidden for exactly the same reason
        // that the pre-snapshot is read before the gate: unknown does not mean "absent".
        provKeepOwn = true;
        diagLog("switch: prov probe FAILED target='" + target + "' — marker NOT overwritten");
      }
      if (provKeepOwn) {
        diagLog("switch: prov KEPT own target='" + target + "' (proof of the name origin is not overwritten by theft)");
      } else {
        db.runRaw("INSERT OR REPLACE INTO _meta (k, v) VALUES (?, ?)", ["ownprov:v1:" + target, "steal|" + sid]);
      }
    });
    // F14: see cmdAttach — the refusal reason is appended after `persist-failed`.
    if (!wrSw.ok) return "❌ switch error: " + (wrSw.error || "persist-failed").slice(0, 120) + (typeof db.persistFailHint === "function" && db.persistFailHint() ? " [" + db.persistFailHint().slice(0, 80) + "]" : "");
    // v9.2: the memory file is NOT created — the bootstrap below only reads/prints the path.
    if (victimSid) {
      const vs = sessionStates.get(victimSid);
      if (vs) {
        // C2: do NOT reset the victim's buffer — save/mark it, writing is blocked by detachedNotice until attach/switch
        vs.name = null; vs.detachedNotice = "detached by switch-steal: use attach/switch (buffer saved, writing blocked until binding)";
        vs.sessionSelectNeeded = true; vs.sessionSelectAttempts = 0;
      }
      diagLog("switch: victim " + victimSid.slice(0, 12) + " detached (steal '" + target + "')");
    }
    // E2: AFTER switch the tab is marked "stolen". The target name for delete is fully under
    // the agent's control, and the names of all sessions are publicly readable via `sql`, so without this
    // mark `switch <foreign>` + `delete <foreign>` destroyed the session, unbinding the real
    // owner. The mark is cleared only by cmdAttach.
    st.name = target; st.sessionSelectNeeded = false; st.detachedNotice = null; st.stolen = true;
    // D3: switch does not adopt (it has no --adopt flag), so the adoption mark is
    // cleared here. Ownership is not granted either: the overriding `stolen` still requires
    // --force + --confirm with the full name.
    st.adopted = false;
    // bootstrap injection
    let count = 0; let brief = "";
    try { count = Number((db.getRaw<Row>("SELECT COUNT(*) c FROM messages WHERE session_name = ?", [target]) as any)?.c ?? 0); } catch {}
    try { brief = String((db.getRaw<Row>("SELECT brief FROM sessions WHERE name = ?", [target]) as any)?.brief ?? ""); } catch {}
    let mdPath = "";
    try { mdPath = getSessionMdPathV5(directory, target); } catch {}
    let switchMdMissing = false;
    if (mdPath) { try { switchMdMissing = !fs.existsSync(mdPath); } catch { switchMdMissing = false; } }
    try { toastFn("🔄 Switch", "Switched to " + target, "success"); } catch {}
    return "✅ Switched to '" + target + "'.\n\n**Bootstrap:** name=`" + target + "`, file=`MEMORY_" + target + ".md` (the runtime does not create the file)" +
      (mdPath ? " (" + mdPath + ")" : "") + ", messages=" + count + (brief ? ", brief=" + brief.slice(0, 200) : "") +
      (switchMdMissing ? ".\n⚠️ Memory file '" + mdPath + "' NOT FOUND. It will not be created automatically — report this to the user; if needed, create it manually." : "") +
      ".\nHow to read the history: SELECT role, text, created_at FROM messages WHERE session_name = '" + target.replace(/'/g, "''") + "' ORDER BY id LIMIT 50." + caseWarn;
  }
  function cmdDetach(sid: string): string {
    if (!sid) return "❌ Failed to determine the tab.";
    // E0: in read-only — no mutations, no ✅.
    if (db.isReadOnly()) return "❌ read-only: DB busy (foreign lock), detach forbidden.";
    const st = sessionStates.get(sid);
    const wr = withCommandWrite("detach", () => {
      // V2-8: the provenance label is deleted TOGETHER with the binding (in the same transaction). Otherwise
      // own|<sid> remains after detach and keeps demanding a second factor from other tabs,
      // even though the binding is gone. A foreign label (another sid) is NOT touched: it is the proof of another
      // tab, and detach of this tab has no right to revoke it.
      const row = db.getRaw<Row>("SELECT session_name FROM bindings WHERE session_id = ?", [sid]);
      db.runRaw("DELETE FROM bindings WHERE session_id = ?", [sid]);
      if (row && (row as any).session_name) {
        const provKey = "ownprov:v1:" + String((row as any).session_name);
        try {
          const prov = db.getRaw<Row>("SELECT v FROM _meta WHERE k = ?", [provKey]);
          if (prov && String((prov as any)?.v || "").split("|")[1] === String(sid)) db.runRaw("DELETE FROM _meta WHERE k = ?", [provKey]);
        } catch (e) { /* no _meta or no row — nothing to delete */ }
      }
    });
    // F14: see cmdAttach — the refusal reason is appended after `persist-failed`.
    if (!wr.ok) return "❌ detach error: " + (wr.error || "persist-failed").slice(0, 120) + (typeof db.persistFailHint === "function" && db.persistFailHint() ? " [" + db.persistFailHint().slice(0, 80) + "]" : "");
    if (st) { st.name = null; st.sessionSelectNeeded = true; st.unsavedMessages.splice(0, st.unsavedMessages.length); }
    return "✅ Detached.";
  }
  function cmdNew(sid: string, rawName: string): string {
    // H3: name length limit (before sanitize truncation) — an explicit refusal instead of silent cutting.
    const h3nw = validateH3SessionName(rawName);
    if (!h3nw.ok) {
      if (h3nw.reason === "h3-name-too-long") return "❌ Name too long (>" + H3_MAX_SESSION_NAME_LEN + " characters). Use a shorter name.";
      return "❌ Invalid name.";
    }
    const target = sanitizeFilename(rawName);
    if (!target) return "❌ Invalid name.";
    if (!sid) return "❌ Failed to determine the tab.";
    // E0: in read-only — no mutations, no ✅, no files.
    if (db.isReadOnly()) return "❌ read-only: DB busy (foreign lock), new forbidden.";
    // E5: the tombstone is not cleared here (see cmdAttach). new is the only command that
    // may return the name into circulation, but even it must ask the owner explicitly.
    try {
      if (typeof db.isSessionTombstoned === "function" && db.isSessionTombstoned(target)) {
        return "❌ Session '" + target + "' was deleted (tombstone). new cannot take this name — first remove the tombstone with an explicit command, otherwise resurrection becomes possible again.";
      }
    } catch (e) { diagLog("new: tombstone probe warn " + errMsg(e).slice(0, 60)); }
    // V2-6: refusal ONLY on a collision with an ENTITY in the DB. A collision with an orphaned file
    // MEMORY_*.md does not block: the template file below is created with the wx flag, and with an existing
    // file the reply honestly reports that the content was not overwritten.
    {
      const caseInfo = { dbHit: false };
      const caseHit = typeof caseCollisionName === "function" ? caseCollisionName(target, null, caseInfo) : null;
      if (caseHit && caseInfo.dbHit) return "❌ Name '" + target + "' differs from the existing session '" + caseHit + "' only by case: on Windows this is the same MEMORY_*.md file, but in the DB they are different rows. Use the exact name '" + caseHit + "'. Nothing has been changed.";
    }
    // C3: new on an occupied name — an explicit refusal (it used to be a silent DELETE WHERE session_name = theft without cleaning up the victim)
    // The alt-name hint accounts for both name occupancy in the DB and an existing same-named file.
    // v9.2: the memory file neither blocks nor cancels the DB write — on `new` the runtime creates
    // a template, but only if the file does not exist yet, and never overwrites an existing one.
    const dbTaken = (cand: string): boolean => {
      try { if (db.getRaw<Row>("SELECT name FROM sessions WHERE name = ?", [cand])) return true; } catch {}
      try { if (db.getRaw<Row>("SELECT session_id FROM bindings WHERE session_name = ?", [cand])) return true; } catch {}
      // A (v9.5): messages are ALSO a sign of existence. A session that already has no row in
      // sessions/bindings (orphaned after a transfer, a partial DB edit or a migration
      // failure), but still has messages, is a live session. Previously it was invisible to new, and
      // `new` with the same name took it over, got the right to delete and erased the orphaned
      // messages. Reproduced: 4 messages, 0 rows in sessions, 0 in bindings — `new` gives ✅.
      try { if (Number((db.getRaw<Row>("SELECT COUNT(*) c FROM messages WHERE session_name = ?", [cand]) as any)?.c ?? 0) > 0) return true; } catch {}
      return false;
    };
    try {
      const occupied = db.getRaw<Row>("SELECT session_id FROM bindings WHERE session_name = ?", [target]);
      if (occupied && String(occupied.session_id) !== sid) {
        const alt = generateUniqueMdPath(target, sid, directory, dbTaken) || (target + "-2");
        return "❌ Session '" + target + "' already exists/taken. Use switch to move to it or new with another name (e.g. '" + alt + "').";
      }
      const sessExists = db.getRaw<Row>("SELECT name FROM sessions WHERE name = ?", [target]);
      if (sessExists) {
        const alt2 = generateUniqueMdPath(target, sid, directory, dbTaken) || (target + "-2");
        return "❌ Session '" + target + "' already exists. Use switch " + target + " to move to it or new " + alt2 + ".";
      }
      // A (v9.5): the same third sign as in cmdDelete (E10). A refusal on it is mandatory, and
      // not only the refusal matters: `new` with this name would not just create a second session, it
      // would assign the tab the RIGHT TO DELETE the orphaned messages (`st.ownedName` plus
      // the durable marker `own|<sid>`), i.e. would erase them on the first `delete` — with a single
      // factor, without --force --confirm. Ownership is therefore NOT granted at all.
      const orphanMsgs = Number((db.getRaw<Row>("SELECT COUNT(*) c FROM messages WHERE session_name = ?", [target]) as any)?.c ?? 0);
      if (orphanMsgs > 0) {
        const alt3 = generateUniqueMdPath(target, sid, directory, dbTaken) || (target + "-2");
        diagLog("new: REFUSED target='" + target + "' orphaned messages=" + orphanMsgs + " (no row in sessions/bindings)");
        return "❌ Session '" + target + "' already exists: the DB has its messages (" + orphanMsgs + "), but no row in sessions/bindings — this is an orphaned session, not a free name."
          + " new does not take such a name: the tab would get the right to delete foreign data. Use switch " + target + " or a new name (e.g. '" + alt3 + "').";
      }
    } catch (e) {
      // A (v9.5): AN OCCUPANCY CHECK THAT COULD NOT BE PERFORMED IS A REFUSAL, NOT "THE NAME
      // IS FREE". Here stood a warn and continuation, i.e. any read error (including
      // exactly the read refusal that left the image unread) handed the tab
      // a foreign name with the right to delete. The meaning of the refusal is the same as for pre-snapshot-aborted in
      // cmdDelete: "could not check" and "taken" must lead to the same outcome.
      diagLog("new: precheck FAILED " + errMsg(e).slice(0, 120));
      return "❌ new: the occupancy check for name '" + target + "' failed (" + errMsg(e).slice(0, 120)
        + ") — nothing created or overwritten. Repeat after the cause is fixed.";
    }
    // E0: mutation ONLY through withWrite. File creation is below, AFTER a successful DB write.
    // V2-10: a protective write failure does not drown in catch{}: it is accumulated and included in the success text,
    // otherwise the command reports ✅ while the durable provenance proof was not written.
    let newOwnProvFailed = false;
    const wrNew = withCommandWrite("new", () => {
      db.ensureSessionRow(sid, target);
      db.runRaw("DELETE FROM bindings WHERE session_id = ?", [sid]);
      db.runRaw("INSERT INTO bindings(session_id, session_name) VALUES(?, ?)", [sid, target]);
      // B (v9.4). ORIGIN, not binding. `new` is the only command that does not
      // TAKE a foreign name but creates its own, so only it can say "this is my work".
      // The marker is written in the same transaction as the binding itself: they cannot diverge, otherwise
      // after a restart the tab would either lose the right to its session or get a foreign one.
      // The value format is the same as in attach/switch (`<kind>|<sid>`), so that the delete gate
      // reads one table, and the kind is determined by the first field.
      try { db.runRaw("INSERT OR REPLACE INTO _meta (k, v) VALUES (?, ?)", ["ownprov:v1:" + target, "own|" + sid]); }
      catch (e) { newOwnProvFailed = true; /* no _meta — session without durable provenance */ }
    });
    // F14: see cmdAttach — the refusal reason is appended after `persist-failed`.
    if (!wrNew.ok) return "❌ new error: " + (wrNew.error || "persist-failed").slice(0, 120) + (typeof db.persistFailHint === "function" && db.persistFailHint() ? " [" + db.persistFailHint().slice(0, 80) + "]" : "");
    const st = getOrCreateState(sid);
    st.name = target; st.sessionSelectNeeded = false; st.detachedNotice = null;
    // B (v9.4): the name created by this tab is its own work (see SessionState.ownedName).
    st.ownedName = target; st.stolen = false; st.adopted = false;
    // v9.2 (SPEC revision 2.4): create the memory template file. The invariant is strict —
    // the runtime creates a NEW MEMORY_*.md only here, only if the file does not exist yet,
    // and only exclusively (flag:"wx" => O_EXCL). Overwriting, appending,
    // renaming and deleting existing MEMORY_*.md is unconditionally forbidden.
    const tplBody =
      "# MEMORY_" + target + "\n" +
      "\n" +
      "> Session: " + target + "\n" +
      "> Created: " + new Date().toISOString() + "\n" +
      "> Format: §4 GLOBAL_MEMORY_RULES (MEMORY_RULES). Summary on top, chronology at the bottom.\n" +
      "\n" +
      "---\n" +
      "\n" +
      "## 📍 Current state\n" +
      "\n" +
      "## 📁 Change history\n" +
      "\n" +
      "## ⚠️ Known issues\n" +
      "\n" +
      "## 📜 Chronology\n" +
      "\n" +
      "## 📁 Project files\n";
    let mdCreated = false;
    let mdExistsAlready = false;
    let mdTemplatePath = "";
    let mdErrCode = "";
    try {
      mdTemplatePath = getSessionMdPathV5(directory, target);
      try { fs.writeFileSync(getSessionMdPathV5(directory, target), tplBody, { flag: "wx" }); mdCreated = true; }
      catch (e) {
        mdErrCode = String((e as any)?.code || "");
        mdExistsAlready = mdErrCode === "EEXIST";
        if (!mdExistsAlready) diagLog("save: new md write failed " + (mdErrCode || "nocode") + " " + errMsg(e).slice(0, 80));
      }
    } catch (e) { diagLog("save: new md-path warn " + errMsg(e).slice(0, 80)); }
    try { toastFn("📝 Session", "Created '" + target + "'", "success"); } catch {}
    return "✅ Session '" + target + "' created in the DB." +
      (newOwnProvFailed
        ? "\n⚠️ WARNING: failed to WRITE the provenance label own|" + sid + " (see diag log) — after a restart the tab will not be able to prove authorship of the name, and deletion will require two factors."
        : "") +
      (mdTemplatePath
        ? (mdCreated
            ? " Template file created: " + mdTemplatePath + " — write into it per §13 MEMORY_RULES."
            : (mdExistsAlready
                ? " ⚠️ WARNING: at path '" + mdTemplatePath + "' an object (file or directory) ALREADY EXISTS — the runtime did NOT modify or overwrite its content. A conflict is possible: another session's data may be there. Report this to the user and agree on the content manually — the runtime does not append to or replace the content of existing memory files."
                : " ⚠️ Template file NOT created: " + mdTemplatePath + " (see the diag log). Create it manually."))
        : " Template file not created: failed to determine the memory file path. Create it manually.");
  }
  // E0+E1+E2+E3+E5+E6+E7+E8+E9+E10+E11: delete.
  //
  // THE ORDER OF STEPS IS THE RECOVERY CONTRACT ITSELF, not decoration:
  //   0. flag parsing and name reachability check (E11);
  //   1. ONE read phase: compensation snapshot + proof of existence (E10);
  //   2. ownership confirmation (E2 "stolen" tab, then E1/E3 over three sources);
  //   3. flush of the victim's unsaved buffer, DISTINGUISHING "empty" and "persist-failed" (E8);
  //   4. DUMP TO DISK — BEFORE the deletion is committed (E6);
  //   5. commit of the deletion; on refusal the dump is removed and the deletion is HONESTLY aborted (E6, E7);
  //   6. tombstone — only if something was really deleted (E5).
  //
  // Branch A (memory files): the runtime NEVER touches MEMORY_*.md — neither .bak, nor unlink,
  // nor rename. The link between branches is only the file name.
  async function cmdDelete(sid: string, rawText: string): Promise<string> {
    const _raw = String(rawText || "");
    const force = /(^|\s)--force(?=\s|$)/.test(_raw);
    // E2: confirmation WITH THE FULL NAME — a separate flag, not a second --force.
    // V2-7: a session name MAY contain spaces (sanitizeFilename keeps them, H3 limits
    // only the length), so `--confirm` takes the WHOLE rest of the line:
    //   delete <name> --force --confirm <name>
    // The previous `\S+` parsing took only the first word of the confirmation: for a name with a space
    // namePart turned into a DOUBLED name, and the confirmation became unexecutable.
    // Matching quotes around the value are allowed: --confirm="<name>".
    let confirmName = "";
    try {
      const cm = /--confirm(?:=|\s+)([\s\S]*)$/.exec(_raw);
      if (cm) {
        let v = String(cm[1] || "").trim();
        if (v.length >= 2) {
          // Codes 34/39 — double/single quote. Quote literals are deliberately not
          // used here: the brace scanner of the harness (.ps1) does not distinguish a quote in a regex literal
          // from a string quote, and such a literal would throw off its brace count.
          const q0 = v.charCodeAt(0), q1 = v.charCodeAt(v.length - 1);
          if ((q0 === 34 || q0 === 39) && q1 === q0) v = v.slice(1, -1).trim();
        }
        confirmName = v;
      }
    } catch (e) { confirmName = ""; }
    const namePart = _raw.replace(/(^|\s)--force(?=\s|$)/g, " ").replace(/(^|\s)--confirm(?:=|\s+)[\s\S]*$/, " ").trim();
    const h3 = validateH3SessionName(namePart);
    if (!h3.ok) {
      if (h3.reason === "h3-name-too-long") return "❌ Name too long (>" + H3_MAX_SESSION_NAME_LEN + " characters). Use a shorter name.";
      return "❌ Invalid name.";
    }
    const target = sanitizeFilename(namePart);
    if (!target) return "❌ Invalid name.";
    // E11: a name unreachable by any command. sanitizeFilename turns
    // ':' into '-', so a session like "unknown:ses_X" lies in the DB but is not addressable: previously such a
    // delete silently answered "deleted" without actually deleting anything.
    const rawSpelled = String(namePart).normalize("NFC").trim();
    if (String(target) !== String(rawSpelled)) {
      return "❌ Name '" + rawSpelled + "' UNREACHABLE: it is transformed into '" + target + "', so no command can address it. The existence of the target was not checked, nothing deleted.";
    }
    if (!sid) return "❌ Failed to determine the tab.";
    // E0: in read-only — no DB mutations, no dump, no ✅.
    if (db.isReadOnly()) return "❌ read-only: DB busy (foreign lock), delete forbidden.";
    const st = getOrCreateState(sid);
    // ---- READ PHASE, one for everything: compensation snapshot AND proof of existence (E10).
    // A read error here means "abort BEFORE mutations", and this is the same pre-snapshot-aborted
    // as before: a gap between "read" and "deleted" is unacceptable in both directions.
    let snapSess: Row[] = [];
    let snapBind: Row[] = [];
    let snapMsg: Row[] = [];
    let snapError: string | null = null;
    let exists = false;
    let exProbe = "";
    try {
      snapSess = db.allRaw<Row>("SELECT * FROM sessions WHERE name = ?", [target]);
      snapBind = db.allRaw<Row>("SELECT * FROM bindings WHERE session_name = ?", [target]);
      snapMsg = db.allRaw<Row>("SELECT * FROM messages WHERE session_name = ?", [target]);
      // E10: a session may have NEITHER a row in sessions, NOR a row in bindings, while messages
      // do exist. That is why "not found" is checked by three signs, and a read
      // refusal is NOT turned into "nothing to delete" — these are different things.
      if (snapSess.length > 0) { exists = true; exProbe = "sessions"; }
      else if (snapBind.length > 0) { exists = true; exProbe = "bindings"; }
      else if (Number((db.getRaw<Row>("SELECT COUNT(*) c FROM messages WHERE session_name = ?", [target]) as any)?.c ?? 0) > 0) { exists = true; exProbe = "messages"; }
    } catch (e) {
      snapError = errMsg(e).slice(0, 150);
    }
    if (snapError) {
      diagLog("delete: ABORT pre-snapshot target='" + target + "' err=" + String(snapError).slice(0, 120));
      return "❌ BLOCKED: pre-snapshot-aborted, deletion aborted before mutations (" + String(snapError).slice(0, 120) + ").";
    }
    // ---- E7: THE IN-MEMORY SNAPSHOT IS THE VERY SAME ONE THAT GOES INTO THE DUMP, AND NO OTHER. ----------
    // Deletion touches not only sessions/bindings/messages: inside the same transaction the
    // legacy tables are cleaned as well. So that the in-memory rollback restores EVERYTHING touched, they are snapshotted
    // HERE, in the same pass and from the same row set that goes into the compensating dump: one
    // query for both uses. A separate SELECT after a failure would be a second, independent
    // query -- and could return a different state than the one actually deleted.
    const legacyTables: { table: string; rows: Row[] }[] = [];
    for (const lt of ["session_owner_history", "session_map", "session_pending_compact"]) {
      try {
        const cols = db.allRaw<Row>("PRAGMA table_info(" + lt + ")").map((r) => String((r as any).name || ""));
        if (cols.indexOf("session_name") < 0) continue;
        legacyTables.push({ table: lt, rows: db.allRaw<Row>("SELECT * FROM " + lt + " WHERE session_name = ?", [target]) });
      } catch (e) { diagLog("delete: legacy snapshot " + lt + " warn " + errMsg(e).slice(0, 50)); }
    }
    if (!exists) {
      diagLog("delete: target NOT FOUND target='" + target + "' force=" + force);
      if (!force) return "❌ Session '" + target + "' not found in the DB (checked: sessions, bindings, messages). Nothing deleted. If this is an orphaned record — repeat with --force.";
      return "❌ Nothing to delete: session '" + target + "' not found in the DB (checked: sessions, bindings, messages).";
    }
    // ---- F10/F11: DURABLE PROVENANCE OF THE BINDING. It is read BEFORE the gate, because
    // the mark "this was not earned but granted" must be at deletion, not at the tab.
    // Absence of a row is NOT forgery: bindings written by a previous build have no marker,
    // and their behavior does not change (see F10/3). An unreadable row, on the contrary, is considered
    // unfavorable: not knowing the origin of the binding, one cannot claim ownership.
    // The key is by NAME: bindings.session_name is unique, so a name has exactly one binding and
    // exactly one record of its provenance (the row comes from the key, not from the data).
    let snapProv: Row[] = [];
    let provReadErr = false;
    try {
      snapProv = db.allRaw<Row>("SELECT * FROM _meta WHERE k = ?", ["ownprov:v1:" + target]);
    } catch (e) {
      provReadErr = true;
    }
    const provRaw = snapProv.length > 0 ? String((snapProv[0] as any)?.v || "") : "";
    const provKind = provRaw.split("|")[0] || "";
    const provSid = provRaw.split("|")[1] || "";
    // ---- G (v9.5). `own|<sid>` is PROOF OF THE ORIGIN OF THE NAME, and it belongs
    // to the SESSION, not to the tab. It must be parsed BEFORE the "stolen tab" gate: in v9.4 this
    // read order made the marker unreachable — the tab with that very sid was declared
    // "stolen" by its own `own|` marker and lost the right to the name it had created.
    const ownProof = provKind === "own" && provSid === String(sid);
    const ownByOther = provKind === "own" && !ownProof;
    // ---- E2: THE "STOLEN" TAB — and now with SEPARATION OF REASONS. `st.stolen` is a TABLE flag:
    // it means "this tab was moved by the switch command", but does NOT mean "to which name".
    // Previously the gate fired on the flag alone and printed "the tab was moved to 'target'" —
    // that is, it named a reason that did not exist whenever the tab was moved to ANOTHER
    // name, while deleting one's own. Reproduced: `new Mine` → `switch Other` → `delete Mine` → refusal
    // with a false text. A refusal that explains a wrong reason is worse than a silent one: it
    // leads the operator to fix something that is not broken.
    const tabNameNow = String(st.name || "");
    let tabBoundHere = false;
    try {
      const br = db.getRaw<Row>("SELECT session_name FROM bindings WHERE session_id = ?", [sid]);
      tabBoundHere = !!br && String((br as any).session_name) === target;
    } catch (e) { diagLog("ownprov: REFUSED stolen probe warn " + errMsg(e).slice(0, 60)); }
    // `own|<sid>` outranks the tab flag: if THIS tab created the name, then its move to
    // another name (and back to this one) cannot take away its right to its own session.
    const stolenHere = !!st.stolen && !ownProof && (tabNameNow === target || tabBoundHere);
    // F10/F11: the same gate also reads the DURABLE marker, because it survives a restart —
    // but for ITS OWN tab (`steal|<my sid>`). The marker `steal|<foreign sid>` describes a foreign
    // binding and does not cancel this tab's ownership.
    const stolenDurable = provKind === "steal" && provSid === String(sid);
    if (stolenHere || stolenDurable) {
      const need = "delete " + target + " --force --confirm " + target;
      if (!force || String(confirmName) !== String(target)) {
        diagLog("delete: REFUSED stolen sid=" + String(sid).slice(0, 12) + " target='" + target + "' force=" + force + " confirm=" + (confirmName || "-") + " durable=" + (stolenDurable ? "1" : "0") + " inMemory=" + (stolenHere ? "1" : "0") + " ownProof=" + (ownProof ? "1" : "0"));
        // Both reasons mean the same thing ("this tab was moved by switch to this name"),
        // only the BASIS of the conclusion differs — memory or disk — and the text must name
        // exactly it: a refusal reason named imprecisely leads to fixing the wrong thing.
        const why = "This tab was moved by the switch command to '" + target + "', and the move alone does NOT confirm ownership"
          + (stolenDurable ? " (confirmed by the durable provenance marker on disk: 'steal')" : " (confirmed by the tab state in memory)");
        return "❌ " + why + ". --force and confirmation with the full name are required: " + need + ". Nothing deleted.";
      }
    }
    // ---- E1 + E3: OWNERSHIP. Three sources, each insufficient alone — and this was established
    // by live data, not by speculation:
    //   * the mirror st.name === target — is laundered by cmdSwitch (overridden above);
    //   * bindings: the EXACT PAIR is checked (session_id = my sid AND session_name = target).
    //     "there is a row with such a name" alone is not enough: 176 of 179 bindings rows are a mass
    //     backfill by one migration, and the largest session has no row in bindings at all;
    //   * sessions: the pair (id = my sid AND name = target) — UNREACHABLE on the v9 schema: in the DDL
    //     sessions (memories-v9.2.ts:832) there is no id column at all, hasLegacySessionsId() there is always
    //     false, so sessPair is always false and this arm is dead on a live database. Kept as
    //     behavior for the v8 schema, where the id column exists.
    // D3: the MIRROR arm is no longer self-sufficient. The tab writes the mirror, so it proves
    // nothing: attach itself creates both the bindings row and st.name, i.e. it grants itself
    // both the "binding" and the "ownership". Therefore the mirror counts only when
    // it is PROVABLE that the tab is not bound to another session and has not renounced ownership explicitly.
    // D3: an adopted orphaned session (attach --adopt) gives work, but not the right to
    // deletion: the same binding as for an ordinary session must not silently turn into
    // permission to destroy foreign data.
    //
    // F13: WHAT THIS GATE GUARANTEES and what it does not. It LOCKS, it does not make impossible.
    // A single `--force` does not pass. `--force --confirm <full name>` passes — a pair of flags
    // typed on one line by the same agent that fully controls the name anyway.
    // Such a bypass exists intentionally (it is checked as a working capability), and calling it
    // "impossibility" would be a lie: it is done in front of the user, runs into the
    // exact name and leaves a compensating dump. The correct conclusion is not "deletion is impossible",
    // but "deletion without the two named factors is impossible".
    let sidBindRows: Row[] = [];
    let readErr = "";
    try { sidBindRows = db.allRaw<Row>("SELECT session_id, session_name FROM bindings WHERE session_id = ?", [sid]); }
    catch (e) { readErr = "bindings(" + errMsg(e).slice(0, 60) + ")"; }
    let sidBoundElsewhere = false;
    let bindPair = false;
    try {
      for (const br of sidBindRows) {
        const bn = String((br as any).session_name || "");
        if (bn === target) bindPair = true; else if (bn) sidBoundElsewhere = true;
      }
    } catch (e) { readErr = readErr || "bindings-row(" + errMsg(e).slice(0, 60) + ")"; }
    let sessPair = false;
    try {
      const legacy = typeof db.hasLegacySessionsId === "function" ? !!db.hasLegacySessionsId() : false;
      if (legacy && db.allRaw<Row>("SELECT id, name FROM sessions WHERE id = ? AND name = ?", [sid, target]).length > 0) sessPair = true;
    } catch (e) { readErr = readErr || "sessions(" + errMsg(e).slice(0, 60) + ")"; }
    const detached = !!st.sessionSelectNeeded;
    const mirrorOwn = String(st.name || "") === target;
    const sessArm = (!String(st.name || "")) && !detached && sessPair && !sidBoundElsewhere;
    // F10/F11: the adoption marker also becomes durable. `adopt` and an unread row
    // both mean "ownership NOT proven", so both revoke ownership the same way.
    const adoptedSelf = !!st.adopted || provKind === "adopt" || provReadErr;
    // G (v9.5). PROOF OF ORIGIN IS A SELF-SUFFICIENT ARM, and the only thing that
    // takes the right away from another tab.
    //   * `ownProof` (marker `own|<my sid>`) — ownership is PROVEN, and neither the binding, nor the mirror, nor
    //     the tab flag can take it away. Otherwise the proof, for the sake of which it lives on
    //     disk, would be weaker than the mirror the tab writes itself.
    //   * `ownByOther` (marker `own|<foreign sid>`) — ownership is TAKEN AWAY. Without this arm, a foreign
    //     tab moving to my session gave it both the binding and the mirror, i.e. exactly what
    //     cmdSwitch deprives it of with the `stolen` flag, — and the gate would collapse in both directions at once.
    let owned = ownProof || (mirrorOwn && !sidBoundElsewhere && !detached) || (bindPair && !sidBoundElsewhere) || sessArm;
    if (readErr) owned = false;
    if (owned && adoptedSelf) owned = false;
    if (owned && ownByOther) owned = false;
    // B (v9.4). A BINDING IS NOT PROVENANCE. cmdAttach itself writes both the bindings row and
    // the mirror st.name, so "I am bound to this name" is a statement of the TAB ITSELF: in the
    // very same way D3 cancelled ownership by the mirror, an ordinary binding granted
    // the tab the right to DELETE data it had just found. The right to irreversible
    // destruction is given not by the binding but by the ORIGIN of the name, and it can be proven in two and
    // only two ways: `new` in this tab (st.ownedName) or the durable marker
    // `own|sid` that survived a restart (provKind === "own"). The `plain` marker is exactly
    // "the name existed, the tab took it", i.e. work imposed from outside.
    //
    // The gate fires ONLY when there is something to lose: an empty name (D3/4) and a binding without data
    // have nothing to protect, and demanding a second factor there is a gate that cannot be used.
    // The absence of a durable marker (a binding of a previous build) does NOT concern the gate: the absence
    // of a proof does not prove forgery (F10/3).
    let attachedData = false;
    if (owned && provKind === "plain" && String(st.ownedName || "") !== target) {
      try {
        attachedData = Number((db.getRaw<Row>("SELECT COUNT(*) c FROM messages WHERE session_name = ?", [target]) as any)?.c ?? 0) > 0;
      } catch (e) {
        // We could not CHECK whether there is data — so there is nothing to prove ownership with, and the right to
        // destruction on an unproven basis is not granted (the same lesson as D1).
        attachedData = true;
        readErr = readErr || "messages(" + errMsg(e).slice(0, 60) + ")";
      }
      if (attachedData) owned = false;
    }
    // ---- D3: TWO FACTORS, NOT ONE FLAG. The former gate let a non-owner through on ONE
    // force flag: neither confirmation, nor name comparison, nor refusal. That is exactly how
    // foreign sessions were erased. Now the only bypass is the deliberate pair "--force + --confirm <full
    // name>", the same one the "stolen tab" gate above already requires: the confirm value
    // IS COMPARED with the target name, rather than just checked for presence.
    const confirmMatch = String(confirmName) === String(target);
    if (!owned && !(force && confirmMatch)) {
      diagLog("delete: REFUSED foreign target='" + target + "' mirror=" + mirrorOwn + " bindPair=" + bindPair + " sessPair=" + sessPair + " sidBoundElsewhere=" + sidBoundElsewhere + " detached=" + detached + " adopted=" + adoptedSelf + " attach-own-data=" + attachedData + " ownProof=" + ownProof + " ownByOther=" + ownByOther + " readErr=" + (readErr || "-") + " force=" + force + " confirm=" + (confirmMatch ? "match" : (confirmName ? "mismatch" : "-")));
      // The refusal does NOT advertise the bypass: the only mention of the flag is the full two-factor
      // command. Previously `delete X --force` was printed here with the name in quotes, i.e. a ready
      // recipe that did not work: the quoted name addressed a different session.
      // G (v9.5). The list of signs is not an explanation: in the reproduced case all
      // listed signs (mirror=true, bindings-pair=true) said "own", yet the refusal was
      // still correct, and without a separate phrase the text would look like a counting defect.
      // Therefore the reason, when it is single and known, is named IN WORDS, not by a flag.
      const because = ownByOther
        ? " Reason: session '" + target + "' was created by another tab — the disk holds the origin marker own|<another tab>. Moving to it (switch/attach) grants a binding but not authorship, so the tab it was attached to cannot delete it."
        : "";
      return "❌ Session '" + target + "' does not belong to this tab (mirror=" + mirrorOwn + ", bindings-pair=" + bindPair + ", sessions-pair=" + sessPair + ", sid bound to another name=" + sidBoundElsewhere + ", tab detached=" + detached + ", adopted via --adopt=" + adoptedSelf + ", attached to data via attach=" + attachedData + ")." + because + " Deleting a foreign session is forbidden, and one force flag is not enough: it is not a bypass. Nothing deleted. For legitimate cleanup of an orphaned session TWO factors are needed: delete " + target + " --force --confirm " + target;
    }
    // ---- E8: flush of the victim's buffer. An exception throw aborts the deletion. A false return is
    // "nothing to save" and the deletion continues; a persist-failed refusal is NOT the same
    // and aborts it, otherwise lost messages would leave together with the session silently.
    for (const [vsid, vs] of Array.from(sessionStates.entries())) {
      if (String(vs.name || "") !== target) continue;
      try {
        const okFlush = await saveCurrentSession(vsid, vs, true);
        if (okFlush === "blocked:persist-failed") {
          diagLog("delete: BLOCKED persist-failed sid=" + String(vsid).slice(0, 12) + " target='" + target + "'");
          return "❌ BLOCKED: saving '" + target + "' failed (persist-failed) — deletion aborted BEFORE any mutations. The data remained in the session, nothing lost and nothing deleted.";
        }
        if (!okFlush) diagLog("delete: flush-before-wipe false sid=" + String(vsid).slice(0, 12) + " (nothing to save — deletion continues)");
      } catch (e) {
        return "❌ BLOCKED: flush-before-wipe failed for '" + target + "', deletion aborted before mutations (" + errMsg(e).slice(0, 120) + ").";
      }
    }
    // ---- The compensation snapshot consists of exactly three tables that exist in the v9 schema:
    // sessions, bindings, messages. The "problems/decisions board" tables do not exist in v9 -- they belong
    // to a non-implemented feature, and STAGE4 explicitly forbids the runtime even to mention them, -- so
    // there is nothing to include them in the snapshot for: there would be nowhere to take them from, and no snapshot truncation occurs.
    // ---- E9 (replacing the size limit with the NUMBER OF COPIES). The dump content cannot be truncated: that is
    // a silent loss of the deleted session's messages, and the harness keeps completeness checks on
    // the full byte-for-byte snapshot. Growth is limited by the number of stored copies.
    //
    // OWNER DECISION (option a): the cleanup of old dumps goes AFTER the new one is published.
    // The reason is not optimization: while the new dump is not on disk under its final name, garbage
    // collection may interfere with saving it, and a cleanup error may turn into data loss.
    // After publication the new dump is already protected, so cleanup cannot be the cause of a refusal and
    // has no right to delete anything "along the way" — at most a diag log entry.
    const DUMP_KEEP = 5;
    // The stage suffix is declared HERE, locally, not at module level: the check harness 5h
    // compiles the cmdDelete body separately and has no access to module-level declarations.
    const STAGE_SUFFIX = ".json.staging";
    // The argument is a FUNCTION PARAMETER, so the path-origin check sees here
    // "function parameter", not a path inside the working tree.
    function dropStaleDump(stalePath: string): void {
      try { fs.unlinkSync(stalePath); } catch (e) { diagLog("delete: prune dump warn " + errMsg(e).slice(0, 60)); }
    }
    // Publication is also via a parameter: the stage path arrives ready-made.
    function publishStagedDump(fromPath: string, toPath: string): boolean {
      try { fs.renameSync(fromPath, toPath); return true; }
      catch (e) { diagLog("delete: publish warn " + errMsg(e).slice(0, 80)); return false; }
    }
    // ---- E7: returning ONE snapshot row to the in-memory database. Columns are taken from the keys of the
    // row itself, not from a hardcoded list: the snapshot was taken as `SELECT *`, so the column set
    // belongs to the data, and a new column does not require editing this code. Table and column names
    // are not literals from user input — the table comes from the fixed list above,
    // the columns come from a snapshot taken by the same DB, so the substitution opens no new vector.
    function restoreRow(table: string, row: Row): void {
      const cols = Object.keys(row);
      if (cols.length === 0) return;
      const placeholders = cols.map(() => "?").join(", ");
      const values = cols.map((c) => { const v = (row as any)[c]; return v === undefined ? null : v; });
      // V1-6: for messages INSERT OR REPLACE is not suitable. With recursive_triggers=OFF (the SQLite
      // default) the implicit deletion of the conflicting row does NOT fire the messages_ad DELETE trigger,
      // while the messages_ai INSERT trigger always fires: a second record with the same rowid
      // appears in messages_fts. An explicit DELETE first fires messages_ad, then INSERT
      // returns the row and its FTS record. For the other tables the behaviour is unchanged.
      if (table === "messages" && row.id !== undefined && row.id !== null) {
        db.runRaw("DELETE FROM messages WHERE id = ?", [row.id]);
      }
      db.runRaw("INSERT OR REPLACE INTO " + table + " (" + cols.join(", ") + ") VALUES (" + placeholders + ")", values);
    }
    // Published dumps: only final `.json`. A stage file ends with `.staging`
    // and NEVER falls under this rule — otherwise the N=5 selection would count as a full copy
    // a file that is not yet published, and could delete it together with the real dumps.
    const publishedDumps = (dumpDir: string): string[] =>
      fs.readdirSync(dumpDir).filter((n) => n.indexOf(".delete-dump-") === 0 && n.endsWith(".json"));
    // ---- E9: WHETHER IT IS WATCHED BY GIT. The check is performed BEFORE the first write: after the first
    // write the file may already be watched, and warning would be too late.
    let gitWatched = false;
    try {
      let probe = getDbDir(directory);
      for (let hop = 0; hop < 24 && probe; hop++) {
        if (fs.existsSync(path.join(probe, ".git"))) { gitWatched = true; break; }
        const up = path.dirname(probe);
        if (!up || up === probe) break;
        probe = up;
      }
    } catch (e) { diagLog("delete: git probe warn " + errMsg(e).slice(0, 60)); }
    const gitNote = gitWatched
      ? " WARNING: the dump directory is inside a git working tree — the dump will come under git's watch (report to the user; the runtime does not edit .gitignore)."
      : " The dump directory is outside a git working tree.";
    // ---- E6: FIRST THE STAGE, THEN THE COMMIT, THEN THE PUBLICATION. Previously the dump was written already under
    // the final name AFTER the commit, and between the transaction and the write the snapshot existed only
    // in memory: a process crash in this window meant the loss of the deleted session WITHOUT a dump.
    // Now the full snapshot lies on disk BEFORE the transaction under the stage name, and gets the final name
    // only after the deletion is actually committed. A transaction failure
    // removes the stage: nothing deleted — nothing to lose, and the snapshot is stale anyway.
    const dumpObj: Record<string, unknown> = {};
    dumpObj.session = snapSess;
    dumpObj.bindings = snapBind;
    dumpObj.messages = snapMsg;
    // V2-9: legacy tables and the provenance label are destroyed by deletion too, and
    // the dump was the only persistent recovery artifact and did not contain them.
    dumpObj.legacy = legacyTables;
    dumpObj.meta = snapProv;
    dumpObj.name = target;
    dumpObj.deleted_at = new Date().toISOString();
    const dumpStamp = String(Date.now());
    const dumpDir = getDbDir(directory);
    // The stage name contains `.delete-dump-` and the `.staging` suffix: the prefix is responsible for the fact that
    // before the transaction the disk holds EXACTLY the full dump (it is recognized by the path
    // origin check and exactly one write site falls under it), and the suffix is responsible for the fact that the file
    // is not yet published and the N=5 selection does not count it as a copy.
    const stagePath = path.join(dumpDir, ".delete-dump-" + target + "-" + dumpStamp + STAGE_SUFFIX);
    let staged = false;
    try {
      fs.writeFileSync(path.join(getDbDir(directory), ".delete-dump-" + target + "-" + dumpStamp + STAGE_SUFFIX), JSON.stringify(dumpObj));
      // V1-7: fsync of the stage BEFORE the transaction. Without it writeFileSync hands data only to the OS cache,
      // and on a power loss a zero-length/partial file remains on disk, which the previous
      // reconcileStagedDumps published under the final name as a complete dump.
      const _stageFd = fs.openSync(stagePath, "r+");
      try { fs.fsyncSync(_stageFd); } finally { fs.closeSync(_stageFd); }
      staged = true;
    } catch (e) {
      diagLog("delete: stage warn " + errMsg(e).slice(0, 80));
      // An unconfirmed stage is not published: deletion has not started yet, the dump is not needed.
      try { dropStaleDump(stagePath); } catch (e2) { }
    }
    if (!staged) {
      return "❌ BLOCKED: the dump was not written to disk (" + target + "), deletion aborted BEFORE mutations — otherwise the deleted session could not be recovered.";
    }
    let totalChanges = 0;
    // ---- E7: observation BEFORE the deletion, not after the refusal. withWrite raises needsSave on entry,
    // so reading the flag in the refusal branch -- means always seeing "dirty" and never learning
    // whether memory matched disk before the attempt. Exactly this observation allows deriving
    // the flag state after rollback instead of assigning it.
    const dirtyBefore = typeof db.isDirty === "function" ? !!db.isDirty() : true;
    // V2-10: a failure to remove the provenance label must not drown in catch{}: the deletion will happen,
    // but the durable label would remain hanging. The flag is carried to the success text.
    let ownProvDropFailed = false;
    const wr = withCommandWrite("delete", () => {
      const bump = (r: unknown): void => { try { totalChanges += Number(((r as any) || {}).changes || 0); } catch (e) { totalChanges += 0; } };
      // Each DELETE is a separate statement: a wrapper like bump(db.runRaw(...)) breaks the anchor
      // of f4-order, which looks for exactly `db.runRaw("...", [target]);`.
      const rBind = db.runRaw("DELETE FROM bindings WHERE session_name = ?", [target]);
      bump(rBind);
      const rMsg = db.runRaw("DELETE FROM messages WHERE session_name = ?", [target]);
      bump(rMsg);
      const rSess = db.runRaw("DELETE FROM sessions WHERE name = ?", [target]);
      bump(rSess);
      // E5: tombstone — ONLY if something was really deleted. It lies in the same transaction,
      // so it cannot appear without a deletion and cannot disappear together with it.
      if (totalChanges > 0) {
        // V2-10: the tombstone propagates the error (ROLLBACK of the deletion) instead of swallowing it. Otherwise
        // the deletion would have happened, the name could be resurrected, and the user would be told ✅.
        try { db.runRaw("INSERT OR REPLACE INTO session_tombstone(name, deleted_at) VALUES(?, ?)", [target, Date.now()]); }
        catch (e) { diagLog("delete: tombstone write warn " + errMsg(e).slice(0, 60)); throw e; }
        // F10/F11: the origin marker goes away IN THE SAME transaction as the session itself. Leaving
        // it would be the worst of the two options: the name stops existing, while the gate keeps
        // demanding two factors from whoever simply binds this name again, — i.e. the record
        // turns into permanent garbage growing by one row for each deleted session.
        // The order is the reverse of the deletion order: first bindings/messages/session, then the marker.
        try { db.runRaw("DELETE FROM _meta WHERE k = ?", ["ownprov:v1:" + target]); }
        catch (e) { ownProvDropFailed = true; }
        for (const lt of legacyTables) {
          try { bump(db.runRaw("DELETE FROM " + lt.table + " WHERE session_name = ?", [target])); }
          catch (e) { diagLog("delete: legacy " + lt.table + " warn " + errMsg(e).slice(0, 50)); }
        }
      }
    });
    // ---- E7: A COMMIT REFUSAL IS A ROLLBACK OF THE DELETION ITSELF IN MEMORY, NOT A FLAG RESET. --------
    // The former behavior left the deletion armed in memory and only blocked re-writing.
    // From this followed the original defect: autosave of ANY other session silently appended to
    // disk the deletion that the user had already been told was refused. Now the rows
    // are returned to the in-memory database the same way they were deleted, and memory again
    // matches disk — after which the flag is derived from observation, not assigned.
    if (!wr.ok) {
      // The tombstone is removed FIRST: it is what means "the deletion happened". While it stands, any
      // existence check considers the session deleted — i.e. exactly the state that
      // was reported to the user as cancelled would keep looking successful.
      let restored = true;
      let restoreErr = "";
      try {
        // A missing table or row here is not a problem: the tombstone might not have appeared.
        try { db.runRaw("DELETE FROM session_tombstone WHERE name = ?", [target]); } catch (e) { }
        // The restore order is the reverse of the deletion order: first the session, then bindings and
        // messages, then the legacy tables. The tombstone is already removed, so integrity
        // constraints, if any, are checked against the restored state, not an empty one.
        for (const lt of legacyTables) {
          for (const row of lt.rows) restoreRow(lt.table, row);
        }
        // F10/F11: the origin marker is part of the same rollback. Not returning it means leaving
        // memory without a gate that still stands on disk: the next autosave of any other session
        // would publish exactly this absence. Exactly the class of divergence that E7 closed
        // for data — for the right to delete.
        for (const row of snapProv) restoreRow("_meta", row);
        for (const row of snapBind) restoreRow("bindings", row);
        for (const row of snapMsg) restoreRow("messages", row);
        for (const row of snapSess) restoreRow("sessions", row);
      } catch (e) {
        restored = false;
        restoreErr = errMsg(e).slice(0, 150);
      }
      // The flag is derived ONLY from the state and ONLY on a full rollback. A partial rollback does not
      // touch the flag: memory then still diverges from disk, and needsSave must remain
      // raised so that the unsaved remainder is not lost.
      if (restored) {
        try { if (typeof db.markRollbackComplete === "function") db.markRollbackComplete(dirtyBefore); }
        catch (e) { restored = false; restoreErr = errMsg(e).slice(0, 150); }
      }
      // V1-5: an in-memory rollback does NOT cancel the image with the deletion already lying in the slot (.pending or
      // .recover.<ts>): the next start with a bad main DB would install it, and the dump stage by
      // then would be deleted. Therefore a slot created by EXACTLY this failed write
      // (provenance known from the writeDbImage result) is released BEFORE the stage is deleted.
      // While the slot is not released, the stage is KEPT: it is the only copy of the deleted data.
      // The totalChanges > 0 condition cuts off the case where the deletion transaction did not run at all
      // (refusal BEFORE it): there the slot, if any, belongs to another, earlier write.
      let slotBlocked = false;
      let slotKeepWhy = "";
      if (restored && totalChanges > 0) {
        let failedSlot = "";
        let failedSlotSha = "";
        try { failedSlot = typeof (db as any).persistFailSlot === "function" ? String((db as any).persistFailSlot() || "") : ""; } catch (e) { failedSlot = ""; }
        try { failedSlotSha = typeof (db as any).persistFailSlotSha === "function" ? String((db as any).persistFailSlotSha() || "") : ""; } catch (e) { failedSlotSha = ""; }
        if (failedSlot) {
          // V1-5: the slot is released ONLY if it holds EXACTLY our image: the SHA-256
          // of the written image is saved together with the address. Otherwise (foreign/modified file)
          // the slot is NOT deleted, and the dump stage is kept too: deleting a foreign one is irreversible.
          let slotIsOurs = false;
          if (failedSlotSha) {
            try { slotIsOurs = crypto.createHash("sha256").update(fs.readFileSync(failedSlot)).digest("hex") === failedSlotSha; } catch (e) { slotIsOurs = false; }
          }
          if (slotIsOurs) dropStaleDump(failedSlot);
          else slotKeepWhy = failedSlotSha ? "sha-mismatch" : "sha-unknown";
          slotBlocked = fs.existsSync(failedSlot);
        }
      }
      let rolledBack = false;
      // V2-10: the dump stage is the ONLY copy of the deleted data, so it can be removed
      // ONLY when the in-memory rollback actually succeeded (restored). Previously deletion
      // proceeded even when !restored: memory stayed truncated, and there was nothing left to restore it from.
      if (restored && !slotBlocked) { try { dropStaleDump(stagePath); rolledBack = true; } catch (e) { diagLog("delete: stage rollback warn " + errMsg(e).slice(0, 60)); } }
      if (!restored) {
        // A separate, distinguishable state: the deletion in memory is NOT cancelled. Leaving it silently
        // armed is not allowed — that is exactly the defect being closed. We report an honest refusal
        // and leave a trace in the diag log so the state is not lost between processes.
        diagLog("delete: ROLLBACK-IN-MEMORY-FAILED target='" + target + "' err=" + restoreErr + " delete=STILL-ARMED-IN-MEMORY needsSave=RAISED stageRolledBack=" + rolledBack);
        return "❌ DELETION DID NOT HAPPEN (DB): " + String(wr.error || "persist-failed").slice(0, 150) +
          ". WARNING: the in-memory rollback of the deletion FAILED (" + restoreErr + ") — the deletion remained armed in memory and may be applied on the next write; the state is recorded in the diag log as delete=STILL-ARMED-IN-MEMORY. Do not continue until the cause is fixed.";
      }
      diagLog("delete: BLOCKED commit err=" + String(wr.error || "persist-failed").slice(0, 120) + " inMemoryRollback=ok dirtyBefore=" + dirtyBefore + " stageRolledBack=" + rolledBack + (slotBlocked ? " failed-slot-kept" + (slotKeepWhy ? "(" + slotKeepWhy + ")" : "") : ""));
      return "❌ DELETION DID NOT HAPPEN (DB): " + String(wr.error || "persist-failed").slice(0, 150) + ". The deletion is rolled back in memory, the session is in place; the dump stage is rolled back" + (rolledBack ? " (removed)." : " (not removed — see the diag log).") + " Nothing was deleted on disk; repeat after the cause is fixed.";
    }
    // ---- PUBLICATION: renaming the stage to the final name. The transaction already happened, so
    // the snapshot on disk is complete and the rename cannot lose it.
    let published = false;
    try { published = publishStagedDump(stagePath, path.join(dumpDir, ".delete-dump-" + target + "-" + dumpStamp + ".json")); } catch (e) { diagLog("delete: publish warn " + errMsg(e).slice(0, 80)); }
    // ---- CLEANUP OF OLD DUMPS, only now. A cleanup error does NOT turn a successful deletion into an
    // error and does NOT delete anything along the way: the deletion is already committed, and the new dump already lies under
    // the final name and cannot get cut — its mtime is fresher than all the others.
    let pruned = 0;
    try {
      const names = publishedDumps(dumpDir);
      if (names.length > DUMP_KEEP) {
        const aged = names.map((n) => { let mt = 0; try { mt = fs.statSync(path.join(dumpDir, n)).mtimeMs; } catch (e) { mt = 0; } return { n: n, mt: mt }; });
        aged.sort((a, b) => b.mt - a.mt || (a.n < b.n ? 1 : -1));
        for (let i = DUMP_KEEP; i < aged.length; i++) { dropStaleDump(path.join(dumpDir, aged[i]!.n)); pruned++; }
      }
    } catch (e) { diagLog("delete: prune pass warn " + errMsg(e).slice(0, 60)); }
    diagLog("delete: dump staged+published=" + published + " pruned=" + pruned + " gitWatched=" + gitWatched);
    // ---- Tab state. Memory files are NOT touched (branch A — human/agent only).
    for (const s of sessionStates.values()) {
      if (s.name === target) { s.name = null; s.sessionSelectNeeded = true; s.unsavedMessages.splice(0, s.unsavedMessages.length); }
    }
    try { toastFn("🗑 Delete", "Deleted '" + target + "' (dump saved, .md untouched)", "warning"); } catch {}
    return "✅ Session '" + target + "' deleted from the DB (dump published" + (published ? "" : " — NOT published, see the diag log") + ", changes=" + totalChanges + (pruned > 0 ? ", old dumps removed=" + pruned : "") + ")." + gitNote +
      (ownProvDropFailed ? "\n⚠️ WARNING: failed to REMOVE the provenance label ownprov:v1:" + target + " (see diag log) — it remained in _meta and may require a second factor when the name is recreated." : "") +
      " The file MEMORY_" + target + ".md is NOT deleted — the runtime does not touch MEMORY_*.md; delete it manually if needed.";
  }

  function cmdRename(sid: string, rawName: string): string {
    const h3 = validateH3SessionName(rawName);
    if (!h3.ok) {
      if (h3.reason === "h3-name-too-long") return "❌ Name too long (>" + H3_MAX_SESSION_NAME_LEN + " characters). Use a shorter name.";
      return "❌ Invalid name.";
    }
    const target = sanitizeFilename(rawName);
    if (!target) return "❌ Invalid name.";
    if (!sid) return "❌ Failed to determine the tab.";
    if (db.isReadOnly()) return "❌ read-only: DB busy (foreign lock), rename forbidden.";
    // V2-2: the rename target is checked against the tombstone the same way as attach/switch/new targets. Without this
    // rename into a deleted name (sessions/bindings/messages empty for it, but the tombstone remained)
    // passed all three existence checks and moved rows under a name that attach/switch/
    // new permanently refuse to resurrect — i.e. it bypassed the E4/E5 guard.
    try {
      if (typeof db.isSessionTombstoned === "function" && db.isSessionTombstoned(target)) {
        return "❌ Session '" + target + "' is deleted (tombstone) — resurrection forbidden. Recovery is possible only manually from the .delete-dump-*.json dump.";
      }
    } catch (e) { diagLog("rename: tombstone probe warn " + errMsg(e).slice(0, 60)); }

    const st = getOrCreateState(sid);
    let oldName = st.name;
    if (!oldName) {
      try {
        const row = db.getRaw<Row>("SELECT session_name FROM bindings WHERE session_id = ?", [sid]);
        if (row?.session_name) { oldName = String(row.session_name); st.name = oldName; }
      } catch {}
    }
    if (!oldName) return "❌ No active session to rename.";
    // V2-6: case collision. The current name (oldName) is EXCLUDED: rename Foo → foo must not
    // see Foo itself. A collision only with a MEMORY_*.md file is a warning, not a refusal:
    // the runtime does not write or overwrite memory files.
    let caseWarn = "";
    {
      const caseInfo = { dbHit: false };
      const caseHit = typeof caseCollisionName === "function" ? caseCollisionName(target, oldName, caseInfo) : null;
      if (caseHit && caseInfo.dbHit) return "❌ Name '" + target + "' differs from the existing session '" + caseHit + "' only by case: on Windows this is the same MEMORY_*.md file, but in the DB they are different rows. Use the exact name '" + caseHit + "'. Nothing has been changed.";
      if (caseHit) caseWarn = "\n⚠️ The memory directory has a file with the same name in a different case ('" + caseHit + "'): on Windows this is the same MEMORY_*.md. The runtime does not rename memory files.";
    }

    if (oldName !== target) {
      // B (v9.4). BOTH SIDES ARE CHECKED, because rename is not "change the signature" but
      // `UPDATE … SET session_name = target`, i.e. moving FOREIGN rows under a foreign name.
      //
      // TARGET: merging. Below stood two checks (sessions and bindings), and both are silent about the very
      // dangerous state — data under the name exists, but no sessions/bindings row: this is exactly
      // how an orphaned session, mentioned by the delete gate comment, looks. The move
      // would merge two message sets into one, and there would be nothing to split them with afterwards.
      try {
        if (db.getRaw<Row>("SELECT name FROM sessions WHERE name = ?", [target])) return "❌ Session '" + target + "' already exists.";
        if (db.getRaw<Row>("SELECT session_id FROM bindings WHERE session_name = ?", [target])) return "❌ Session '" + target + "' is already attached.";
        const tgtMsgs = Number((db.getRaw<Row>("SELECT COUNT(*) c FROM messages WHERE session_name = ?", [target]) as any)?.c ?? 0);
        if (tgtMsgs > 0) return "❌ Under the name '" + target + "' there are already messages (" + tgtMsgs + "), and no sessions/bindings rows for it — this is orphaned data. Rename would merge them with '" + oldName + "' into one set. Nothing changed.";
      } catch (e) { return "❌ rename error: " + errMsg(e).slice(0, 120); }
      //
      // SOURCE: the mirror proves nothing (the same reason as in the delete gate — it is written
      // by the tab itself). Only what is confirmed by THIS tab's BINDING or
      // by the fact that it created the name itself (`new`) may be renamed. And exactly as in the delete gate, the check
      // stays silent when there is nothing to rename: an empty name is not dangerous, and a gate blocking empty
      // names is a gate that cannot be used.
      try {
        let srcPair = false;
        for (const br of db.allRaw<Row>("SELECT session_id, session_name FROM bindings WHERE session_id = ?", [sid])) {
          if (String((br as any)?.session_name || "") === oldName) srcPair = true;
        }
        if (!srcPair && String(st.ownedName || "") !== oldName) {
          const srcMsgs = Number((db.getRaw<Row>("SELECT COUNT(*) c FROM messages WHERE session_name = ?", [oldName]) as any)?.c ?? 0);
          if (srcMsgs > 0) return "❌ Rename source not confirmed: under the name '" + oldName + "' there are messages (" + srcMsgs + "), but this tab has no bindings row for this name, and the name was not created by it (`new`). Only what the tab created itself or is really bound to can be renamed. Nothing changed.";
        }
      } catch (e) { return "❌ rename error: " + errMsg(e).slice(0, 120); }
    }

    // Deliberately NO checks for the existence of MEMORY_*.md on disk: the memory file is
    // branch A, the only writer is a human/agent. The runtime does not interfere with its existence
    // and does not make it a condition of success/error.

    // V2-10: a failure to move the provenance label does not drown in catch{}: rename will happen, but the label
    // will remain under the old name. The flag is carried to the success text.
    let provMoveFailed = false;
    const wr = withCommandWrite("rename", () => {
      if (oldName !== target) {
        db.runRaw("UPDATE messages SET session_name = ? WHERE session_name = ?", [target, oldName]);
        db.runRaw("UPDATE bindings SET session_name = ?, bound_at = datetime('now','localtime') WHERE session_name = ?", [target, oldName]);
        db.runRaw("UPDATE sessions SET name = ?, updated_at = datetime('now','localtime') WHERE name = ?", [target, oldName]);
        // F10/F11: the origin marker MOVES together with the name. The record key is by name
        // (bindings.session_name is unique), and rename changes exactly the name. A marker left under the old
        // name would mean that the new name is "own": after a restart `st.stolen` is no longer
        // in memory, the binding answers for the new name, and the deletion would pass without two factors —
        // `switch <foreign> -> rename <new> -> restart` would launder exactly what F10/F11
        // close. The step is in the same transaction as the rename itself: the renaming and the marker either
        // exist together, or neither exists. The value (`<kind>|<sid>`) does not change: session_id on
        // rename is the same, so the marker remains accurate.
        try {
          const prov = db.getRaw<Row>("SELECT v FROM _meta WHERE k = ?", ["ownprov:v1:" + oldName]);
          if (prov?.v) {
            db.runRaw("INSERT OR REPLACE INTO _meta (k, v) VALUES (?, ?)", ["ownprov:v1:" + target, String(prov.v)]);
            db.runRaw("DELETE FROM _meta WHERE k = ?", ["ownprov:v1:" + oldName]);
          }
        } catch (e) { provMoveFailed = true; /* no _meta (and then rename would not have renamed rows anyway) */ }
      } else {
        db.ensureSessionRow(sid, target);
        db.runRaw("UPDATE sessions SET updated_at = datetime('now','localtime') WHERE name = ?", [target]);
      }
    });
    // F14: see cmdAttach — the refusal reason is appended after `persist-failed`.
    if (!wr.ok) return "❌ rename error: " + (wr.error || "persist-failed").slice(0, 150) + (typeof db.persistFailHint === "function" && db.persistFailHint() ? " [" + db.persistFailHint().slice(0, 80) + "]" : "");

    // Branch A (MEMORY_*.md): the runtime NEVER renames, creates or
    // modifies memory files. Below is only the transactional UPDATE in the DB (Branch B).
    for (const s of sessionStates.values()) {
      if (s.name === oldName) {
        s.name = target;
        s.sessionSelectNeeded = false;
        s.detachedNotice = null;
        // G (v9.5). The right to delete FOLLOWS THE NAME. v9.3 did this, v9.4 did not: after
        // `new A; rename B; delete B` the tab lost ownedName, while the durable marker
        // `own|A` had already moved to `own|B`, i.e. the right to its own session disappeared
        // completely — and not by someone else's will, but by its own command.
        if (s.ownedName === oldName) s.ownedName = target;
      }
    }
    if (oldName === target) return "✅ Session '" + target + "' already has this name (only updated_at refreshed). The runtime does not create the file MEMORY_" + target + ".md.";
    const head = "✅ Session renamed in the DB: '" + oldName + "' → '" + target + "'.";
    const provWarn = provMoveFailed
      ? "\n⚠️ WARNING: failed to MOVE the provenance label (see diag log) — it remained under the name '" + oldName + "', and the deletion gate may behave inconsistently."
      : "";
    return head + provWarn + caseWarn + "\n\n⚠️ WARNING: the file 'MEMORY_" + oldName + ".md' was NOT renamed — the runtime never modifies, renames or creates MEMORY_*.md files. Rename it manually to 'MEMORY_" + target + ".md'." +
      "\nResponsibility for orphaned/renamed MEMORY_*.md files lies with the initiator of the rename command.";
  }

  // --- E3 sql handler: SELECT/WITH-only, auto LIMIT, header/footer (C5: no fake abort timeout) ---
  // H1+H2+H3 merged: isolation removed, attribution + execution-safety caps.
  function sqlDenied(message: string): string {
    CONFIG.sql_denied++;
    diagLog("sql_denied: rejected");
    return message;
  }
  function cmdSql(sid: string, rawSql: string): string {
    const st = sid ? sessionStates.get(sid) : undefined;
    const cur = st?.name || "";
    const g = guardSelectOnly(rawSql);
    if (!g.ok) {
      diagLog("sql: REJECT " + (g.reason || ""));
      if (g.reason === "too-long") return sqlDenied("❌ Query too long (>" + MAX_SQL_CHARS + " characters). Narrow the query.");
      return sqlDenied("❌ Only SELECT/WITH queries (" + (g.reason || "reject") + ").");
    }
    // H1: read isolation removed — @memories sql is universal, cross-session reading is legitimate.
    // H2 attribution BEFORE H3 limits, BEFORE execution: a bare aggregate without GROUP BY session_name
    // gets the H2 error "add GROUP BY session_name", a JOIN without session_name — the H2 error.
    const ga2 = guardAttribution(g.query!);
    if (!ga2.ok) {
      diagLog("sql: REJECT attribution " + (ga2.reason || ""));
      return sqlDenied(ga2.message || "❌ No session_name attribution (H2).");
    }
    const attributed = autoAddSessionName(g.query!);
    if (attributed !== g.query!) diagLog("sql: H2 auto-add session_name");
    // H3: OFFSET-cap + heavy estimate BEFORE execution (recursive CTE, deep OFFSET,
    // aggregate over a large table without LIMIT). Row-cap is applied inside applyAutoLimit.
    const h3 = guardH3Limits(attributed);
    if (!h3.ok) {
      diagLog("sql: REJECT h3 " + (h3.reason || ""));
      if (h3.reason === "h3-deep-offset") return sqlDenied("❌ OFFSET too deep (>" + H3_OFFSET_CAP + "). Narrow the query (paginate by a window over id/created_at).");
      if (h3.reason === "h3-recursive-CTE") return sqlDenied("❌ Recursive CTE (WITH RECURSIVE or a self-referencing CTE) rejected (H3 heavy protection).");
      if (h3.reason === "h3-alloc-heavy") return sqlDenied("❌ The query allocates too much memory (zeroblob/randomblob/printf with a large argument) — rejected (H3 heavy protection). Reduce the size.");
      if (h3.reason === "h3-multisource-orderby") return sqlDenied("❌ ORDER BY over multiple messages sources without a safe LIMIT rejected (H3 heavy protection): sorting materialises the whole product of tables. Add LIMIT and sort by id/rowid, or narrow the sources.");
      if (h3.reason === "h3-aggregate-no-limit") return sqlDenied("❌ Aggregate over a large table without LIMIT rejected (H3 heavy guard): add LIMIT " + H3_ROW_CAP + " or a session_name = :current filter.");
      return sqlDenied("❌ Query rejected (H3 execution-safety).");
    }
    const { wrapped, cap } = applyAutoLimit(attributed);
    // E2-fix: parameters are searched in the shadow copy (outside '...'/"..."/`...` and comments),
    // otherwise the literal text=':foo' would be falsely rejected as an "unknown parameter".
    // G4(c)+V3-9: EXACTLY :current/:name are allowed; ?/$/@ (including numeric @1/:1)
    // are rejected BEFORE execution by the single sqlUnsupportedParam check.
    const _sh = shadowSql(wrapped);
    const paramReject = sqlUnsupportedParam(_sh);
    if (paramReject) return sqlDenied(paramReject);
    // H1: hasFtsScope removed — FTS search over all sessions is legitimate, there is no separate check.
    // H3: the allow_cross_session flag is removed together with the function (there are no bypass flags).
    // D1: substitution BEFORE the first execution (single path), :current and :name supported.
    const finalSql = substituteSessionParams(wrapped, cur);
    let rows: Row[];
    // H3 time-cap honestly: sql.js executes synchronously — a long SELECT cannot be interrupted.
    // Therefore heavy ones are rejected BEFORE execution (guardH3Limits/guardAttribution/too-long),
    // and afterwards — wall-clock time-cap: exceeding H3_SQL_TIMEOUT_MS → output refusal + diagLog.
    const t0 = Date.now();
    try {
      rows = db.allRaw<Row>(finalSql, []);
    } catch (e) {
      // L2/V3-8: a bare FTS with an explicit session_name/id (manually, bypassing autoAdd) fails
      // with "no such column" — we return a clear message instead of raw SQL noise. The FTS diagnosis
      // is honest only if the OUTER FROM really starts with messages_fts.
      const em = errMsg(e);
      const ofp = h2OuterFromPart(attributed);
      if (/\bno such column\b/i.test(em) && ofp !== null && /^\s*messages_fts\b/.test(ofp) && !/\bmessages\b/.test(ofp)) {
        diagLog("sql: L2 bare-FTS no-such-column " + em.slice(0, 120));
        return "❌ FTS query on messages_fts without JOIN messages: the session_name/id columns exist only in messages. Use JOIN — e.g.: SELECT m.session_name, f.text FROM messages_fts f JOIN messages m ON m.id=f.rowid WHERE messages_fts MATCH '...' LIMIT 5. Details: " + em.slice(0, 120);
      }
      return "❌ SQL error: " + em.slice(0, 200);
    }
    const elapsed = Date.now() - t0;
    // H3: hard time-cap post factum (interrupting the sync engine is impossible — honestly documented).
    if (elapsed > H3_SQL_TIMEOUT_MS) {
      diagLog("sql: H3-TIMEOUT " + elapsed + "ms > " + H3_SQL_TIMEOUT_MS + "ms (interruption impossible, sql.js sync — output rejected)");
      return "❌ SQL timeout exceeded (" + elapsed + "ms > " + H3_SQL_TIMEOUT_MS + "ms). Narrow the query (session_name = :current filter, LIMIT " + H3_ROW_CAP + ").";
    }
    let slowNote = "";
    // H3: before the time-cap — only an agg-slow warning (threshold H3_SLOW_AGG_MS); the general
    // SLOW above H3_SQL_TIMEOUT_MS is already turned into a refusal by the output (see H3-TIMEOUT above).
    // H1: the AGG slow-log branch with AGG_SLOW_MS is removed, replaced by H3_SLOW_AGG_MS.
    if (elapsed > H3_SLOW_AGG_MS && isAggregateQuery(shadowSql(attributed).toLowerCase())) {
      diagLog("sql: AGG-SLOW " + elapsed + "ms");
      slowNote = "\n\n⚠️ Aggregate executed in " + elapsed + "ms — add a session_name = :current filter to speed it up.";
    }
    // E (v9.4). The header declares the DB state BEFORE the table: otherwise the agent reads "own session: … ·
    // limit: N" and is sure that the data before it comes from the file, while in reality it is an empty in-memory database.
    const head = "own session: " + (cur || "(not attached)") + " · limit: " + cap
      + (db.isMemoryOnly() ? "\n\n" + db.memoryOnlyNote() : "") + "\n\n";
    if (!rows.length) return head + db.formatSqlResult(rows) + "\n\n❌ Not found." + slowNote; // P9(b): explicit 0 rows (the head/format/slowNote context is preserved).
    const j2k = j2FindKeys(rows);
    const j2cat = (() => { try { return h2IsCatalogOnly(shadowSql(attributed).toLowerCase()); } catch { return false; } })();
    if (!j2k.nameKey && !j2k.idKey && !j2k.sidKey) {
      if (j2cat) return head + db.formatSqlResult(rows) + "\n\ncatalog: attribution not required" + slowNote;
      return head + db.formatSqlResult(rows) + "\n\n⚠️ output without attribution (no id/rowid/session_name/session_id column — own/foreign indistinguishable)" + slowNote;
    }
    // K1: effective id key accounting for aliases (id AS myid), CTE, UNION.
    const k1id = k1ResolveIdKey(rows, attributed);
    const truncNote = ""; // canon: no J1 streaming (I1 outside K1 scope), row-cap already applied in applyAutoLimit.
    if (k1id.idKey) {
      // K1-forged id: the id column is set by a constant/expression of the query, not by a
      // DB row (SELECT 2 AS id, rowid+1 AS id, UNION mixing) — the signature is not confirmed.
      if (k1id.forged) {
        diagLog("sql: K1 forged-id col=" + String(k1id.idKey));
        return head + db.formatSqlResult(rows) + "\n\nown: 0 · foreign: 0 · ⚠️ signature substitution: the identifier is set by the query (constant/expression — forgery possible), the signature is not confirmed by DB rows" + slowNote + truncNote;
      }
      // --- K1 ground-truth branch: batch lookup id → session_name+text+role from the DB ---
      // The signature is confirmed only by the pair (id + content): a row with such id
      // AND such text/role must actually exist in the DB.
      // H1 (L1): id is compared only with its own source table (k1id.idTable).
      // Scoping is applied when the query mentions exactly one attribution table;
      // otherwise the fail-closed mode is used.
      const idKeyEff = k1id.idKey;
      const rowIds: (number | null)[] = rows.map((r) => j2ParseRowId((r as any)[idKeyEff]));
      const uniq = [...new Set(rowIds.filter((v): v is number => v !== null))];
      const truth = new Map<number, { s: string; t: string; r: string }>();
      const ambig = new Set<number>();
      if (uniq.length) {
        const ph = uniq.map(() => "?").join(",");
        const perId = new Map<number, Set<string>>();
        const content = new Map<number, { s: string; t: string; r: string }>();
        let scopeTables: string[] = ["messages"];
        try {
          const shLow = shadowSql(attributed).toLowerCase();
          const mentioned = (["messages"] as const).filter((t) => new RegExp("\\b" + t + "\\b").test(shLow));
          if (k1id.idTable && K1_ATTR_TABLES.has(k1id.idTable) && mentioned.length === 1 && mentioned[0] === k1id.idTable) {
            scopeTables = [k1id.idTable];
            diagLog("sql: K1 H1-scoped idTable=" + k1id.idTable);
          }
        } catch { /* pooled, fail-closed */ }
        for (const t of scopeTables) {
          let rs: Row[] = [];
          // full set (id+session+text+role); fallback is shorter if the schema differs
          try { rs = db.allRaw<Row>("SELECT id, session_name, text, role FROM " + t + " WHERE id IN (" + ph + ")", uniq); }
          catch { try { rs = db.allRaw<Row>("SELECT id, session_name, text FROM " + t + " WHERE id IN (" + ph + ")", uniq); } catch { rs = []; } }
          if (!rs.length) { try { rs = db.allRaw<Row>("SELECT id, session_name FROM " + t + " WHERE id IN (" + ph + ")", uniq); } catch { rs = []; } }
          for (const r of rs) {
            const k = Number((r as any).id);
            const s = String((r as any).session_name ?? "");
            if (!perId.has(k)) perId.set(k, new Set());
            perId.get(k)!.add(t + "∶" + s);
            if (!content.has(k)) content.set(k, { s, t: String((r as any).text ?? ""), r: String((r as any).role ?? "") });
          }
        }
        for (const [k, set] of perId) {
          // the same id in different tables/sessions — ambiguous, do not sign
          const sess = new Set([...set].map(x => x.split("∶")[1]));
          if (sess.size === 1 && content.has(k)) truth.set(k, content.get(k)!);
          else ambig.add(k);
        }
      }
      // content keys in the output (text/role — case-insensitive)
      const rowKeys = Object.keys(rows[0] || {});
      const textKey = rowKeys.find(k => String(k).toLowerCase() === "text") ?? null;
      const roleKey = rowKeys.find(k => String(k).toLowerCase() === "role") ?? null;
      let mine = 0, other = 0, unver = 0, mism = 0, forged = 0;
      const mismSamples: string[] = [];
      const forgedSamples: string[] = [];
      rows.forEach((r, i) => {
        const rid = rowIds[i];
        const claimed = j2k.nameKey ? String((r as any)[j2k.nameKey as string] ?? "") : "";
        const t = (rid !== null && !ambig.has(rid)) ? truth.get(rid) : undefined;
        if (t === undefined) {
          if (rid === null || ambig.has(rid)) unver++;
          else { forged++; if (forgedSamples.length < 3) forgedSamples.push("id=" + String(rid) + " not in DB"); }
          return;
        }
        // K1: the content must match (if the output contains it)
        if (textKey && String((r as any)[textKey] ?? "") !== t.t) {
          forged++;
          if (forgedSamples.length < 3) forgedSamples.push("id=" + String(rid) + " text≠DB");
          return;
        }
        if (roleKey && t.r && String((r as any)[roleKey] ?? "") !== t.r) {
          forged++;
          if (forgedSamples.length < 3) forgedSamples.push("id=" + String(rid) + " role≠DB");
          return;
        }
        if (j2k.nameKey && claimed !== t.s) {
          mism++;
          if (mismSamples.length < 3) mismSamples.push("id=" + String(rid) + " claimed'" + claimed.slice(0, 40) + "'≠DB'" + String(t.s).slice(0, 40) + "'");
          return;
        }
        if (t.s === cur) mine++; else other++;
      });
      // K1 fail-closed: any substitution/fabrication — 0/0 without "verified", only a warning.
      if (mism > 0 || forged > 0) {
        diagLog("sql: K1 unverified mism=" + mism + " forged=" + forged);
        let foot = "\n\nown: 0 · foreign: 0 · ⚠️ signature substitution: the claimed is not confirmed by DB rows (forgery possible)";
        if (mism > 0) foot += " · mismatch with DB: " + mism + (mismSamples.length ? " (" + mismSamples.join("; ") + ")" : "");
        if (forged > 0) foot += " · unconfirmed rows (id+content not in DB): " + forged + (forgedSamples.length ? " (" + forgedSamples.join("; ") + ")" : "");
        return head + db.formatSqlResult(rows) + foot + slowNote + truncNote;
      }
      let foot = "\n\nown: " + mine + " · foreign: " + other + " (verified by id+content→DB)";
      if (unver > 0) foot += " · ⚠️ unconfirmed rows: " + unver + " (id not in DB or ambiguous — not signed as own)";
    return head + db.formatSqlResult(rows) + foot + slowNote + truncNote;
    }
    // --- claim-only branch: only session_name/session_id, without row-id ---
    // K1: the origin of the name — by the query (aliases/CTE/UNION). A constant/expression
    // instead of a table column (CTE laundering, UNION mixing, 'alice' AS session_name) is
    // fail-closed 0/0: there are no such rows in the DB, nothing to sign.
    const claimKey: string | null = j2k.nameKey ?? j2k.sidKey;
    if (claimKey) {
      const cp = k1ProvOf(attributed, claimKey);
      if (cp.prov === "forged") {
        diagLog("sql: K1 forged-claim col=" + String(claimKey));
        return head + db.formatSqlResult(rows) + "\n\nown: 0 · foreign: 0 · ⚠️ signature substitution: the session name is set by the query (constant/expression — forgery possible, CTE/UNION/alias), there are no such rows in the DB" + slowNote;
      }
    }
    // --- claim-only branch: only session_name/session_id, without row-id ---
    const refNames = new Set<string>();
    try { for (const r of db.allRaw<Row>("SELECT name FROM sessions")) refNames.add(String((r as any).name)); } catch {}
    try { for (const r of db.allRaw<Row>("SELECT session_name FROM bindings")) refNames.add(String((r as any).session_name)); } catch {}
    let sid2name: Map<string, string> | null = null;
    if (!j2k.nameKey && j2k.sidKey) {
      sid2name = new Map();
      try { for (const r of db.allRaw<Row>("SELECT session_id, session_name FROM bindings")) sid2name.set(String((r as any).session_id), String((r as any).session_name)); } catch {}
    }
    let mine = 0, other = 0, forged = 0;
    const forgedSamples: string[] = [];
    for (const r of rows) {
      let v: string;
      if (j2k.nameKey) v = String((r as any)[j2k.nameKey as string] ?? "");
      else {
        const sid = String((r as any)[j2k.sidKey as string] ?? "");
        v = sid2name?.get(sid) ?? "";
        if (!v) { forged++; if (forgedSamples.length < 3 && sid) forgedSamples.push(sid.slice(0, 60)); continue; }
      }
      if (!refNames.has(v)) { forged++; if (forgedSamples.length < 3 && v) forgedSamples.push(v.slice(0, 60)); continue; }
      if (v === cur) mine++; else other++;
    }
    let foot = "\n\nown: " + mine + " · foreign: " + other + " · ⚠️ claimed by the query, not confirmed by rows (no id/rowid — compared only with sessions; UNION/constant may lie)";
    if (forged > 0) foot += " · ⚠️ nonexistent name: " + forged + (forgedSamples.length ? " (e.g. '" + forgedSamples.join("', '") + "')" : "");
    return head + db.formatSqlResult(rows) + foot + slowNote;
  }

  // --- tool dispatcher ---
  interface MemoriesArgs {
    command?: string;
    text?: string;
    sessionID?: string;
  }

  const toolHandler = async (args: MemoriesArgs, tctx: any): Promise<string> => {
    try {
      if (!String(args?.command || "").trim()) return toolHandler({ ...(args as any), command: "state" }, tctx);
      const c = (tctx as any)?.client ?? (ctx as any).client;
      const explicitSid = pickExplicitSid(
        c?.sessionID,
        (tctx as any)?.sessionID,
        args?.sessionID,
        (tctx as any)?.properties?.id,
        (tctx as any)?.properties?.sessionID,
      );
      const sid = explicitSid; // only an explicit sessionID from input/output/properties
      if (!sid) return "❌ Failed to determine the tab (sid = null).";

      const cmd = String(args?.command || "").trim();
      const text = String(args?.text || "");
      const st = getOrCreateState(sid);
      if (cmd === "state") {
        // E (v9.4). The warning goes FIRST, not after the header and not only for an attached
        // tab. A tab that is not yet attached also has the right to check "is the database alive":
        // it is exactly this tab the agent will ask "state" to understand where to write at all, and silence here
        // is more dangerous than quiet: the agent will decide the DB is in place and start working.
        const memOnly = db.isMemoryOnly() ? db.memoryOnlyNote() + "\n" : "";
        if (!st.name) return memOnly + (st.detachedNotice ? "⚠️ " + st.detachedNotice + "\n" : "") + "Tab is not bound. Use attach / new / switch.";
        let mc = 0;
        try { mc = Number((db.getRaw<Row>("SELECT COUNT(*) c FROM messages WHERE session_name = ?", [st.name]) as any)?.c ?? 0); } catch (e) { diagLog("state: messages COUNT failed " + errMsg(e).slice(0, 80)); }
        return memOnly + "Session: " + st.name + "\nMessages: " + mc + "\nVersion: " + CONFIG.VERSION +
          "\nCounters: inject_ok=" + CONFIG.inject_ok + " | no_session=" + CONFIG.no_session +
          " | sql_denied=" + CONFIG.sql_denied + " | save=" + CONFIG.save;
      }
      if (cmd === "sql") return cmdSql(sid, text);
      // V2-3: attach changes st.name, so the unsaved tail of the old session must go
      // under the OLD name BEFORE the change — otherwise the next autosave attributes the tab history
      // to the new name. This is the same pre-flush as in switch/detach/new/rename, but the outcome here is
      // NO LONGER IGNORED: a persist-failed refusal aborts attach (otherwise the name change
      // would go through and the tail would be silently lost), other failures are visible as a warning.
      if (cmd === "attach") {
        if (st.name) {
          // M3: cmdAttach below changes st.name, so the warning text must remember
          // the OLD name: otherwise the user would read "saving the tail of session 'new name'",
          // although the tail of the old one was not saved.
          const prevName = st.name;
          const pf = await saveCurrentSession(sid, st, true);
          if (pf === SAVE_OUTCOME.blockedPersistFailed) {
            return "❌ BLOCKED: saving '" + prevName + "' failed (persist-failed) — attach aborted before the binding change. Data remained in the session, nothing lost and nothing changed.";
          }
          const attached = cmdAttach(sid, text);
          const dirtyAfter = typeof db.isDirty === "function" ? db.isDirty() : true;
          // M3: "attach done" cannot be claimed when cmdAttach refused (❌).
          const attachOk = !String(attached).startsWith("❌");
          return pf === false && dirtyAfter
            ? attached + "\n⚠️ WARNING: pre-save of the session tail '" + prevName + "' is not confirmed (see diag log) — " + (attachOk ? "attach was done, but part of the history might not have reached the disk." : "attach was NOT done (see the reply above), the binding is unchanged; part of the history might not have reached the disk.")
            : attached;
        }
        return cmdAttach(sid, text);
      }
      if (cmd === "switch") { if (st.name) await saveCurrentSession(sid, st, true); return await cmdSwitch(sid, text); }
      if (cmd === "detach") { if (st.name) await saveCurrentSession(sid, st, true); return cmdDetach(sid); }
      if (cmd === "new") { if (st.name) await saveCurrentSession(sid, st, true); return cmdNew(sid, text); }
      if (cmd === "delete") return await cmdDelete(sid, text);
      if (cmd === "rename") { if (st.name) await saveCurrentSession(sid, st, true); return cmdRename(sid, text); }
      if (cmd === "cleanup") {
        // E13: ONLY a binding that has NEITHER a row in sessions
        // NOR messages is considered orphaned. Previously the condition was just the absence of a row in sessions, and
        // cleanup deleted the binding of a live session (on a live database — opencode-memories, 5 messages):
        // after that its messages were covered by NO ownership arm at all — neither the mirror, nor
        // bindings, nor sessions — i.e. they became unmanageable garbage.
        let n = 0;
        try {
          const orphans = db.allRaw<Row>("SELECT session_id FROM bindings WHERE session_name NOT IN (SELECT name FROM sessions) AND session_name NOT IN (SELECT session_name FROM messages)");
          n = orphans.length;
        } catch (e) { return "❌ cleanup error: " + errMsg(e).slice(0, 120); }
        let orphanRows: { sid: string; name: string }[] = [];
        const wr = withCommandWrite("cleanup", () => {
          const rows = db.allRaw<Row>("SELECT session_id, session_name FROM bindings WHERE session_name NOT IN (SELECT name FROM sessions) AND session_name NOT IN (SELECT session_name FROM messages)");
          orphanRows = rows.map((r) => ({ sid: String((r as any).session_id ?? ""), name: String((r as any).session_name ?? "") })).filter((r) => r.sid && r.name);
          db.runRaw("DELETE FROM bindings WHERE session_name NOT IN (SELECT name FROM sessions) AND session_name NOT IN (SELECT session_name FROM messages)");
          // V2-8: dangling provenance labels of orphaned bindings are deleted in the same
          // transaction. A label of another sid is not touched (see cmdDetach).
          for (const o of orphanRows) {
            try {
              const provKey = "ownprov:v1:" + o.name;
              const prov = db.getRaw<Row>("SELECT v FROM _meta WHERE k = ?", [provKey]);
              if (prov && String((prov as any)?.v || "").split("|")[1] === o.sid) db.runRaw("DELETE FROM _meta WHERE k = ?", [provKey]);
            } catch (e) { }
          }
        });
        if (!wr.ok) return "❌ cleanup error: " + (wr.error || "persist-failed").slice(0, 120);
        for (const o of orphanRows) {
          try {
            const st = sessionStates.get(o.sid);
            if (!st) continue;
            if (st.name !== o.name) continue;
            const sess = db.getRaw<Row>("SELECT name FROM sessions WHERE name = ?", [o.name]);
            if (sess) continue;
            sessionStates.delete(o.sid);
          } catch {}
        }
        return "✅ Cleanup complete. Bindings removed: " + n + ".";
      }
      return "Unknown command: " + cmd + ". Available: state | sql | attach | switch | detach | new | delete | rename | cleanup";
    } catch (e) { return "Error: " + String(e); }
  };

  // ========== 6. HOOKS ==========

  const chatMessageHandler = async (_input: any, _output: any): Promise<void> => {
    try {
      const explicitSid = pickExplicitSid(
        (_input as any)?.sessionID,
        (_output as any)?.sessionID,
        (_input as any)?.properties?.id,
        (_output as any)?.properties?.id,
        (_input as any)?.properties?.sessionID,
        (_output as any)?.properties?.sessionID,
      );
      const sid = explicitSid; // only an explicit sessionID from input/output/properties
      if (!sid) return;
      const st = getOrCreateState(sid);
      if (!st.name) return;
      if (st.detachedNotice) return;
      await saveCurrentSession(sid, st, false);
    } catch (e) { diagLog("chat.message: ERROR " + errMsg(e).slice(0, 100)); }
  };

  const eventHandler = async (ev: any): Promise<void> => {
    try {
      // opencode calls the hook as { event: { id, type, properties } } (Hooks.event?: (input:{event: Event}) => Promise<void>).
      // The type lives on the NESTED object; a non-string type is an unrecognised event and is dropped.
      // `type` is guaranteed to be a string: no string candidate -> "".
      const typeCands: unknown[] = [(ev as any)?.type, (ev as any)?.event?.type, (ev as any)?.event];
      let type = "";
      for (const c of typeCands) { if (typeof c === "string" && c) { type = c; break; } }
      if (type && dedupOnce(loggedEventTypes, type)) { diagLog("event: type=" + String(type)); }
      if (type === "session.created") {
        // EventSessionCreated = { type, properties: { info: Session } } -> the session id is properties.info.id.
        // ev.id / ev.event.id are EVENT ids and are deliberately never candidates.
        const explicitSid = pickSessionSid(
          (ev as any)?.event?.properties?.info?.id,
          (ev as any)?.properties?.info?.id,
          (ev as any)?.event?.sessionID,
          (ev as any)?.sessionID,
        );
        if (!explicitSid) return;
        const sid = explicitSid;
        // V2-5: parentID lives in the Session object, i.e. in properties.info (like id above).
        // The previous paths (ev.parentID / properties.parentID / parentId) do not exist on a real
        // event, so the child-session filter was dead and a subagent received
        // sessionSelectNeeded/[SESSION-START]. The old variants are kept last as a fallback.
        const parentID = (ev as any)?.parentID
          || (ev as any)?.properties?.info?.parentID
          || (ev as any)?.event?.properties?.info?.parentID
          || (ev as any)?.properties?.parentID
          || (ev as any)?.properties?.parentId
          || null;
        if (parentID) return;
        const st = getOrCreateState(sid);
        try {
          const row = db.getRaw<Row>("SELECT session_name FROM bindings WHERE session_id = ?", [sid]);
          if (row) { st.name = String(row.session_name); st.sessionSelectNeeded = false; }
          else { st.sessionSelectNeeded = true; st.sessionSelectAttempts = 0; }
        } catch { st.sessionSelectNeeded = true; }
      } else if (type === "session.idle") {
        // EventSessionIdle = { type, properties: { sessionID } } -> the session id is properties.sessionID.
        const explicitSid = pickSessionSid(
          (ev as any)?.event?.properties?.sessionID,
          (ev as any)?.properties?.sessionID,
          (ev as any)?.event?.sessionID,
          (ev as any)?.sessionID,
        );
        if (!explicitSid) return;
        const sid = explicitSid;
        const st = sid ? sessionStates.get(sid) : undefined;
        if (sid && st?.name) { try { await saveCurrentSession(sid, st, false); } catch {} }
      }
    } catch (e) { diagLog("eventHandler: ERROR " + errMsg(e).slice(0, 100)); }
  };

  const systemTransformHandler = async (_input: any, output: any): Promise<void> => {
    try {
      const explicitSid = pickExplicitSid((_input as any)?.sessionID, (output as any)?.sessionID, (_input as any)?.properties?.id, (_input as any)?.properties?.sessionID);
      const sid = explicitSid;
      if (!output) return;
      if (!sid) { CONFIG.no_session++; diagLog("no_session: no sid"); return; }
      if (output && sid) {
        let st: any = sid ? sessionStates.get(sid) : undefined;
        // Hydration of the binding from the DB. sessionStates is process memory, empty after a restart,
        // and opening an already existing tab does not produce session.created: `st` was undefined,
        // bound was always false, and [SESSION-SELECT] went into the inject instead of [MEMORY-FILE].
        // The only persistent source of the binding is bindings, we read it lazily and only
        // when there is no name in memory. The row is absent => the session is not attached (detach deletes
        // the row), so getOrCreateState is NOT called: an empty record would mean "known,
        // but not attached", whereas before it did not exist at all. A DB error must not break the inject.
        if (sid && (!st || !(st as any).name)) {
          try {
            const row = db.getRaw<Row>("SELECT session_name FROM bindings WHERE session_id = ?", [sid]);
            if (row) {
              const hs = getOrCreateState(sid);
              hs.name = String(row.session_name);
              hs.sessionSelectNeeded = false;
              st = hs;
            }
          } catch (e) { diagLog("bind-hydrate: warn " + errMsg(e).slice(0, 100)); }
        }
        const sys: any = (output as any).system;
        if (!Array.isArray(sys) && typeof sys !== "string") {
          diagLog("inject: unexpected system type");
          return;
        }
        const linkFirst = "[MEMORY-FILE] Session attached to memory file:";
        const linkPathPrefix = "  @MEMORIES/MEMORY_";
        const linkRead = "Read it at the start of work (§5), write only per §13 — after user confirmation.";
        const linkLast = "There is no separate block after compaction.";
        let linkBlock: string | null = null;
        if (!st || !sid) {
          linkBlock = null;
        } else if ((st as any).name) {
          const clean = sanitizeFilename(String((st as any).name));
          if (clean) {
            linkBlock = linkFirst + "\n" + linkPathPrefix + clean + ".md\n" + linkRead + "\n" + linkLast;
          }
        }
        const names = getSessionList();
        const selectFirst = "[SESSION-SELECT] Choose a memory session: ";
        const selectLast = " Commands: @memories attach <name> | @memories new <name>";
        const instr = selectFirst + (names.slice(0, 30).join(", ") || "(no sessions — create one via @memories new <name>)") + selectLast;
        const bound = !!(st && (st as any).name);
        type OwnedKind = "rules" | "mem" | "sel";
        type OwnedSpan = { start: number; end: number; kind: OwnedKind };
        type OwnedStringEdit = { index: number; spans: OwnedSpan[] };
        type StringBlock = { contentEnd: number; next: number };
        const readLine = (cur: string, start: number): StringBlock => {
          let contentEnd = start;
          while (contentEnd < cur.length && cur[contentEnd] !== "\n" && cur[contentEnd] !== "\r") contentEnd++;
          let next = contentEnd;
          if (next < cur.length) {
            if (cur[next] === "\r" && cur[next + 1] === "\n") next += 2;
            else next += 1;
          }
          return { contentEnd, next };
        };
        const matchStringBlock = (cur: string, start: number, kind: OwnedKind): StringBlock | null => {
          if (start < 0 || start >= cur.length) return null;
          if (kind === "rules") {
            let pos = start;
            for (let i = 0; i < MEMORY_RULES.length; i++) {
              const line = readLine(cur, pos);
              if (cur.slice(pos, line.contentEnd) !== MEMORY_RULES[i]) return null;
              if (i < MEMORY_RULES.length - 1 && line.next === line.contentEnd) return null;
              pos = line.next;
              if (i === MEMORY_RULES.length - 1) return line;
            }
            return null;
          }
          const first = readLine(cur, start);
          const firstText = cur.slice(start, first.contentEnd);
          if (kind === "mem") {
            if (firstText !== linkFirst) return null;
            const second = readLine(cur, first.next);
            const secondText = cur.slice(first.next, second.contentEnd);
            if (!secondText.startsWith(linkPathPrefix) || secondText.length <= linkPathPrefix.length + 3 || !secondText.endsWith(".md")) return null;
            const memoryName = secondText.slice(linkPathPrefix.length, -3);
            const directName = memoryName.length <= 100 ? sanitizeFilename(memoryName) : "";
            const prefixedName = /^MEMORY_/i.test(memoryName) && memoryName.length <= 100 ? sanitizeFilename("MEMORY_" + memoryName) : "";
            if (memoryName.length > 100 || (memoryName !== directName && memoryName !== prefixedName)) return null;
            const third = readLine(cur, second.next);
            if (cur.slice(second.next, third.contentEnd) !== linkRead) return null;
            const fourth = readLine(cur, third.next);
            if (cur.slice(third.next, fourth.contentEnd) !== linkLast) return null;
            return fourth;
          }
          if (!firstText.startsWith(selectFirst) || !firstText.endsWith(selectLast) || firstText.length <= selectFirst.length + selectLast.length) return null;
          return firstText.slice(selectFirst.length, firstText.length - selectLast.length).trim() ? first : null;
        };
        const markerKindAt = (cur: string, start: number, contentEnd: number): OwnedKind | null => {
          const line = cur.slice(start, contentEnd);
          const candidates: { kind: OwnedKind; marker: string }[] = [
            { kind: "rules", marker: MEMORY_RULES[0] },
            { kind: "mem", marker: linkFirst },
            { kind: "sel", marker: selectFirst },
          ];
          for (const candidate of candidates) {
            if (line === candidate.marker || (line.length > 0 && (line.startsWith(candidate.marker) || candidate.marker.startsWith(line)))) return candidate.kind;
          }
          return null;
        };
        const findStringSpans = (cur: string): OwnedSpan[] => {
          const spans: OwnedSpan[] = [];
          let pos = 0;
          while (pos < cur.length) {
            const line = readLine(cur, pos);
            const kind = markerKindAt(cur, pos, line.contentEnd);
            if (kind) {
              const match = matchStringBlock(cur, pos, kind);
              if (match && match.next > pos) {
                spans.push({ start: pos, end: match.next, kind });
                pos = match.next;
                continue;
              }
            }
            pos = line.next > pos ? line.next : pos + 1;
          }
          return spans;
        };
        const findArrayOwned = (arr: any[]): { removals: OwnedSpan[]; edits: OwnedStringEdit[]; hasRules: boolean } => {
          const removals: OwnedSpan[] = [];
          const edits: OwnedStringEdit[] = [];
          let hasRules = false;
          for (let i = 0; i < arr.length;) {
            if (i + MEMORY_RULES.length <= arr.length) {
              let exact = true;
              for (let j = 0; j < MEMORY_RULES.length; j++) {
                if (arr[i + j] !== MEMORY_RULES[j]) { exact = false; break; }
              }
              if (exact) {
                removals.push({ start: i, end: i + MEMORY_RULES.length, kind: "rules" });
                hasRules = true;
                i += MEMORY_RULES.length;
                continue;
              }
            }
            const value = arr[i];
            if (typeof value === "string") {
              const embedded = findStringSpans(value);
              if (embedded.length > 0) {
                let covered = 0;
                let whole = true;
                for (const span of embedded) {
                  if (span.kind === "rules") hasRules = true;
                  if (whole && span.start === covered) covered = span.end;
                  else whole = false;
                }
                if (whole && covered === value.length) removals.push({ start: i, end: i + 1, kind: embedded[0].kind });
                else edits.push({ index: i, spans: embedded });
              }
            }
            i++;
          }
          return { removals, edits, hasRules };
        };
        const canonicalEntries: any[] = [...MEMORY_RULES];
        if (linkBlock) canonicalEntries.push(linkBlock);
        if (!bound) canonicalEntries.push(instr);
        if (Array.isArray(sys)) {
          const owned = findArrayOwned(sys);
          const addedRules = !owned.hasRules;
          for (const edit of owned.edits) {
            let value = sys[edit.index] as string;
            for (let i = edit.spans.length - 1; i >= 0; i--) {
              const span = edit.spans[i];
              value = value.slice(0, span.start) + value.slice(span.end);
            }
            sys[edit.index] = value;
          }
          for (let i = owned.removals.length - 1; i >= 0; i--) sys.splice(owned.removals[i].start, owned.removals[i].end - owned.removals[i].start);
          sys.unshift(...canonicalEntries);
          if (addedRules) { CONFIG.inject_ok++; diagLog("inject: ok"); }
        } else {
          const cur = String(sys);
          const spans = findStringSpans(cur);
          const addedRules = !spans.some((span) => span.kind === "rules");
          const eol = /\r\n|\n|\r/.exec(cur)?.[0] || "\n";
          const canonical = canonicalEntries.join(eol);
          const unrelatedParts: string[] = [];
          let cursor = 0;
          for (const span of spans) {
            unrelatedParts.push(cur.slice(cursor, span.start));
            cursor = span.end;
          }
          unrelatedParts.push(cur.slice(cursor));
          const unrelated = unrelatedParts.join("");
          let reconciled = unrelated ? canonical + eol + unrelated : canonical;
          if ((cur.endsWith("\n") || cur.endsWith("\r")) && !reconciled.endsWith("\n") && !reconciled.endsWith("\r")) reconciled += eol;
          (output as any).system = reconciled;
          if (addedRules) { CONFIG.inject_ok++; diagLog("inject: ok"); }
        }
      }
    } catch (e) { diagLog("system.transform: ERROR " + errMsg(e).slice(0, 80)); }
  };

  const messagesTransformHandler = async (_input: any, output: any): Promise<void> => {
    try {
      const normalizeSid = (candidate: unknown): string | null => {
        if (typeof candidate !== "string") return null;
        const normalized = candidate.trim();
        return normalized || null;
      };
      const wrapperSids: string[] = [];
      const wrapperCandidates = [
        (_input as any)?.sessionID,
        (output as any)?.sessionID,
        (_input as any)?.properties?.id,
        (_input as any)?.properties?.sessionID,
        (output as any)?.properties?.id,
        (output as any)?.properties?.sessionID,
      ];
      for (const candidate of wrapperCandidates) {
        const normalized = normalizeSid(candidate);
        if (normalized) wrapperSids.push(normalized);
      }
      if (new Set(wrapperSids).size > 1) return;
      const messages = Array.isArray(output?.messages) ? output.messages : null;
      const messageSids = new Set<string>();
      let allMessagesHaveSid = !!messages && messages.length > 0;
      if (messages) {
        for (const message of messages) {
          const messageSid = normalizeSid(message?.info?.sessionID);
          if (messageSid) messageSids.add(messageSid);
          else allMessagesHaveSid = false;
        }
      }
      if (messageSids.size > 1) return;
      const wrapperSid = wrapperSids[0] || null;
      const messageSid = messageSids.size === 1 ? messageSids.values().next().value : null;
      if (wrapperSid && messages && messages.length > 0 && messages.some((message: any) => message?.info?.sessionID !== wrapperSid)) return;
      if (!wrapperSid && (!allMessagesHaveSid || !messageSid)) return;
      const sid = wrapperSid || messageSid;
      const startMarker = "[SESSION-START]";
      const startText = startMarker + " Choose a session: @memories attach <name> | @memories new <name>";
      const isOwnedStart = (message: any): boolean => {
        const id = message?.info?.id;
        const parts = message?.parts;
        return !!sid &&
          normalizeSid(message?.info?.sessionID) === sid &&
          typeof id === "string" &&
          id.length > "memv9-".length &&
          id.startsWith("memv9-") &&
          Array.isArray(parts) &&
          parts.some((part: any) => part?.type === "text" && part?.text === startText);
      };
      if (messages) {
        for (const message of messages) {
          const hasStartMarker = Array.isArray(message?.parts) && message.parts.some((part: any) => part?.type === "text" && typeof part?.text === "string" && (part.text === startMarker || part.text === startText));
          if (hasStartMarker && !isOwnedStart(message)) return;
        }
      }
      if (!output) return;
      if (!sid) return;
      if (messages) {
        const st = getOrCreateState(sid);
        const ownedIndexes: number[] = [];
        for (let i = 0; i < messages.length; i++) {
          if (isOwnedStart(messages[i])) ownedIndexes.push(i);
        }
        if (ownedIndexes.length > 0) {
          for (let i = ownedIndexes.length - 1; i > 0; i--) messages.splice(ownedIndexes[i], 1);
          if (messages.some((message: any) => isOwnedStart(message))) st.sessionStartInjected = true;
          return;
        }
        if (st.name || st.sessionStartInjected) return;
        const startMessage = {
          info: {
            id: "memv9-" + crypto.randomUUID(),
            sessionID: sid,
            role: "user",
            time: { created: Date.now() },
          },
          parts: [{
            type: "text" as const,
            text: startText,
          }],
        };
        const before = messages.length;
        messages.unshift(startMessage);
        if (messages.length === before + 1 && messages[0] === startMessage) st.sessionStartInjected = true;
      }
    } catch (e) { diagLog("messages.transform: ERROR " + errMsg(e).slice(0, 80)); }
  };

  const disposeHandler = async (): Promise<void> => {
    if (isDisposed) return;
    try { await Promise.allSettled(Array.from(saveChain.values())); } catch {}
    try { db.flush(); } catch {}
    // FENCE (path 6 of 6): fsyncFileSync(getDbPath(directory)) opens the DB file in "r+" —
    // on Windows this is a busy handle provoking EPERM in the writer. Only while the lock is ours.
    try { if (db.assertLockHeld("dispose:fsync-db")) fsyncFileSync(getDbPath(directory)); } catch {}
    for (const [sid, st] of sessionStates) {
      try { if (st.name) await Promise.race([saveCurrentSession(sid, st, true), new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 30000))]); }
      catch (e) {
        // C6: the dead unsavedMessages dump is removed — the buffer is filled nowhere (.push
        // is absent), v8 saves synchronously via saveCurrentSession. Log only.
        diagLog("dispose: save failed for " + sid.slice(0, 12) + " " + errMsg(e).slice(0, 80));
      } finally {
        // D7: even on timeout — flush to disk what managed to be written, before close().
        try { db.persistSync(); } catch {}
      }
    }
    isDisposed = true;
    sessionStates.clear(); savingSessions.clear();
    try { db.close(); } catch {}
  };

  return {
    "chat.message": chatMessageHandler,
    event: eventHandler,
    "experimental.chat.system.transform": systemTransformHandler,
    "experimental.chat.messages.transform": messagesTransformHandler,
    tool: {
      "memories": {
        description: "Session memory v9.6 (bindings + append-only + SELECT-only sql, exclusive MEMORY_*.md template create on new).",
        args: {
          command: { description: "state/sql/attach/switch/detach/new/delete/rename/cleanup" },
          text: { description: "Payload" },
        },
        execute: toolHandler,
      },
    },
    dispose: disposeHandler,
  };
// @ts-expect-error — SDK expects Zod schemas for tool args, Plugin type mismatch
}) satisfies Plugin;
