# Changelog

## [2.0.2] — 2026-12-23

Patch release: the session-list guidance and the `sessions` schema are aligned with how the runtime actually stores message counts.

### Fixed
- **MEMORY_RULES session list:** the `@memories sql` query suggested for listing sessions no longer assumes a `msg_count` column on `sessions`. It counts messages with a subquery over `messages`; `GROUP BY session_name, updated_at` and `LIMIT 200` keep it inside the SQL guard's H2/H3 gates.
- **`sessions` DDL:** `msg_count INTEGER NOT NULL DEFAULT 0` is declared for legacy/external compatibility (old live databases and external consumers already carry it). The runtime does not read or write this column; the counts shown by the rules come from the subquery above.

## [2.0.1] — 2026-12-23

Patch release: the v9.6 runtime, translated to English. No new commands, hooks, tables or
config keys — this release hardens the existing persistence, session-identity and SQL-guard
mechanisms. The database is still `MEMORIES/session-memory/opencode-memories.db`.

### Fixed
- **Database persistence:** a read failure (`EACCES`/`EBUSY`/`EMFILE`/`EIO`) is no longer treated as a missing database file, so an empty writable database can no longer be created and saved over the real one. The main image is read and validated before the database is closed and before promotion to writer; transient read errors are retried; an image left over from a failed write is flushed before a new transaction starts.
- **Staged dumps:** only a complete, fsynced dump is published; an incomplete stage is kept as is instead of being renamed into the final dump name. Images left in `.pending`/`.recover.*` slots are tracked with their SHA-256 and released only when they are provably ours.
- **Session identity:** `ensureSessionRow` no longer silently succeeds when the legacy schema already holds the id under another name; `rename` respects tombstones; Windows case collisions of session names are rejected with a clear message; the durable `own|<sid>` provenance label is no longer overwritten by `attach`/`switch`, and failures to write or move it are surfaced in the reply; `--confirm` accepts names containing spaces; a binding/memory-name mismatch after promotion refuses the write.
- **SQL guard:** only named parameters `:current` / `:name` are accepted (positional `?`, `@name` and `$name` are rejected before execution); GROUP BY parsing, outer-SELECT `*`/`session_name` analysis and self-referencing CTE detection are tightened; allocation-heavy builtins (`zeroblob`/`randomblob`/`printf` with a large argument) and multi-source `ORDER BY` without a safe LIMIT are rejected.

## [2.0.0] — 2026-12-19

2.0.0 is a new runtime. The plugin source is the v9.5 codebase, translated to English and
re-packaged for public use. Data lives in `MEMORIES/session-memory/opencode-memories.db`
(overridable via `dbFile` / `memoriesDir` in `config.json`) and in the agent-written
`MEMORIES/MEMORY_<name>.md` files.

### Added
- Session bindings: a `bindings` table maps an OpenCode tab to a named memory session, unique on both sides. `attach`, `switch`, `detach`, `new`, `rename`, `delete` and `cleanup` manage them.
- Append-only message archive in SQLite with FTS5: every user and assistant **text** message is stored as-is, keyed on `(session_name, ext_id)`. Tool calls, tool output, reasoning, attachments and images are not archived.
- SELECT-only `sql` command: a lexical guard (single statement, `SELECT`/`WITH` only, no modifying CTEs, 5000-character cap), named-parameter substitution (`:current`, `:name`), automatic `LIMIT`/`OFFSET` clamping, and execution-safety caps.
- Result attribution: every SQL result is annotated with how many rows are provably the querying session's own, verified against the database by row id and content. Unverifiable rows are reported as unverified; forged identifiers or forged session-name claims fail closed to zero.
- Crash-safe database handling: a staged dump is published to the live file, `.recover.*` slots of the last-resort image are kept and the newest valid one is selected, the SQLite header and required tables are validated before an image is accepted, and sidecar files are pruned to a bounded number.
- Exclusive `MEMORY_*.md` template creation on `new` — the file is created only if absent, and an existing memory file is never overwritten, renamed or truncated by the runtime.
- Idempotent system-prompt reconciliation: the memory rules, the memory-file link and the session-selection line are located and replaced in place instead of being appended again.

### Removed
- The `decisions` and `problems` tables and the commands `add-decision`, `resolve-decision`, `add-problem`, `close-problem`. Decisions and problems are now captured by the agent writing into `MEMORY_*.md`.
- The `search`, `list`, `stats`, `sessions` and `tables` commands (already non-functional in 1.1.0). Use `sql` instead.
- Compaction-specific hooks and the automatic post-compaction memory block. The plugin registers six hooks and no compaction hook: `chat.message`, `event`, `experimental.chat.system.transform`, `experimental.chat.messages.transform`, `tool`, `dispose`.

### Changed
- `state` returns a session summary (name, message count, version, counters) instead of dumping the memory file.
- `:current` in `sql` resolves to the session **name**, not the session id.
- Cross-session reads are allowed; every result is attributed rather than filtered.
- Session names longer than 64 characters are rejected instead of silently truncated.

### Migration notes
- The database file name is unchanged from 1.1.0: `opencode-memories.db`, in the same directory. 2.0.0 opens the file 1.1.0 left behind.
- There is no dedicated 1.1.0 → 2.0.0 migration. One idempotent schema pass runs on first start, flagged by `_meta.schema_v8_done`: it detects a legacy database by column shape, takes a best-effort backup, applies the DDL, backfills legacy rows, checks that session and message counts did not drop, then records the flag. Run one tab at a time until it has completed.

### Known issues
- `messages.created_at` is not ISO-8601. The value comes from `m?.info?.createdAt || m?.info?.time?.created || new Date().toISOString()`, and the SDK messages expose `time.created` as epoch milliseconds, so rows written by 2.0.0 hold a decimal string such as `"1759051200000"` while rows written by 1.1.0 hold local-time strings. Date-range comparisons do not mix the two shapes.
- `verbose` in `config.json` is inert: the function it feeds is defined and never called.

## [1.1.0] — 2026-07-18

### Added
- Unattached session detection (syntheticName flag) — POST-COMPACTION no longer created for unnamed sessions
- Safety timer cancellation — compact timer cancels on normal completion, no unnecessary 120s wait
- Conditional compact prompt — unattached sessions get "What shall we do next?" instead of broken MEMORY link
- Defense-in-depth disposal guards — isDisposed check in systemTransform and messagesTransform handlers
- Pending state cleanup on session operations (detach, new, switch)

### Fixed
- cleanupSessionState now fully clears all timers and flags (systemTransformCalled, pendingPostCompact, isCompacting)
- systemTransformCalled map cleared on plugin dispose — prevents stale entries
- Detach now properly removes pendingPostCompact timer

## [1.0.0] — 2026-07-18

### Added
- v1.0 release — stable API, full English translation
- All plugin strings and prompts translated to English
- Comprehensive OSS documentation (README, SECURITY, CONTRIBUTING, CoC)
- CI pipeline with npm audit

### Fixed
- Type safety annotations for SDK type mismatches
- SECURITY.md contact email added
- CI: removed strict type check (known SDK incompatibility)

## [0.1.0] — 2026-07-17

### Added
- Initial release of opencode-memories plugin
- Session management with SESSION-START / SESSION-SELECT protocol
- POST-COMPACTION protocol for context preservation after session compaction
- AUTO-SAVE proposal after logical milestones
- Tool commands: state, add-decision, resolve-decision, add-problem, close-problem, rename, new, switch, attach, detach, delete, sql, cleanup
- SQLite-based storage with FTS5 full-text search
- MEMORY file generation in markdown format
- Per-session state isolation
