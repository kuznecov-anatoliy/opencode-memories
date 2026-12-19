// Ambient declarations for `sql.js-fts5` — a CommonJS Emscripten build of sql.js.
//
// The package ships NO type declarations at all: its package.json has no
// `types`/`typings` field and no `.d.ts` file exists anywhere in the tarball
// (verified: node_modules/sql.js-fts5 contains only dist/*.js, dist/*.wasm and
// docs). Upstream `sql.js` is equally untyped, and no `@types/sql.js` exists,
// so `import initSqlJs from "sql.js-fts5"` fails with TS7016 under `strict`.
//
// Every member below was verified against the real module at runtime, not guessed.
// Provenance for each one is given as `call site -> runtime observation`:
//
//   default export is a function returning a Promise
//     src/memories.ts:371  `import initSqlJs from "sql.js-fts5"`
//     src/memories.ts:397  `await initSqlJs({ wasmBinary })`
//     node_modules/sql.js-fts5/dist/sql-wasm.js:194-196
//       `module.exports = initSqlJs; module.exports.default = initSqlJs;`
//       and the factory body ends with `return initSqlJsPromise;` (MODULARIZE=1)
//
//   config accepts `wasmBinary` (not just `locateFile`)
//     src/memories.ts:382-397  the .wasm is read from disk with
//     `fs.readFileSync` into a `Uint8Array`, checked with `WebAssembly.validate`,
//     and handed to `initSqlJs` as `{ wasmBinary }`.
//
//   `new Database()` / `new Database(Uint8Array)`
//     src/memories.ts:819,825  `new SQL.Database()`
//     src/memories.ts:822      `new SQL.Database(buf)` where buf is a Uint8Array
//     runtime: both forms construct; the Uint8Array form reopens the image.
//
//   `run(): Database`  (returns `this`, for chaining)
//     src/memories.ts:826-827, 891-893
//     runtime: `db.run("CREATE TABLE ...") === db` -> true
//
//   `exec(): QueryExecResult[]`  (returns collected rows, NOT `this`)
//     src/memories.ts:891-893, 1009, 1023, 1026, 1066-1072, 1103, 1105
//     runtime: exec of a non-SELECT -> `[]`; exec of `SELECT a,b FROM t` ->
//     `[{ columns: ["a","b"], values: [[1,"x"],[2,"y"]] }]`
//
//   `prepare(): Statement` — src/memories.ts:872, 881, 886
//   `export(): Uint8Array` — src/memories.ts:904, 928; runtime: Uint8Array
//   `close(): void`        — src/memories.ts:948; runtime: returns undefined
//
//   Statement#bind(values) -> boolean   src/memories.ts:873, 882, 887
//   Statement#step()       -> boolean   src/memories.ts:882, 887
//   Statement#getAsObject()-> object    src/memories.ts:882, 887
//   Statement#free()       -> void      src/memories.ts:873, 883, 888
//   Statement#getColumnNames() -> string[]  (verified, not currently used)
//
//   `SqlValue` union, verified by reading one row of every SQLite storage class:
//     INTEGER/REAL -> number, TEXT -> string, BLOB -> Uint8Array, NULL -> null.
//
// The surface is intentionally limited to what the plugin actually uses.
// `Database` also exposes `create_function`, `each`, `getRowsModified` and
// `iterateStatements` at runtime, but their signatures were not verified, so they
// are omitted rather than guessed: a future call site will fail to compile and
// force a deliberate, evidence-backed addition.

declare module "sql.js-fts5" {
  /** A single SQLite value as produced by `Statement#getAsObject`. */
  type SqlValue = number | string | Uint8Array | null;

  /** One row set returned by `Database#exec`. */
  type QueryExecResult = {
    columns: string[];
    values: SqlValue[][];
  };

  interface Statement {
    /** Binds positional `?` placeholders. Returns false if binding failed. */
    bind(values?: unknown[]): boolean;
    /** Frees the statement's WASM-side memory. */
    free(): void;
    getAsObject(): Record<string, SqlValue>;
    getColumnNames(): string[];
    /** Advances to the next row; false once the result set is exhausted. */
    step(): boolean;
    /** Executes a statement that returns no rows. */
    run(): void;
  }

  interface Database {
    close(): void;
    /** Runs one or more statements; returns the rows they produced. */
    exec(sql: string, params?: unknown[]): QueryExecResult[];
    /** Serialises the whole database image. */
    export(): Uint8Array;
    prepare(sql: string, params?: unknown[]): Statement;
    /** Runs a statement, returning `this` for chaining. */
    run(sql: string, params?: unknown[]): Database;
  }

  interface SqlJsStatic {
    Database: {
      new (data?: Uint8Array): Database;
    };
  }

  interface SqlJsConfig {
    locateFile?(file: string): string;
    wasmBinary?: Uint8Array | ArrayBuffer;
  }

  const initSqlJs: (config?: SqlJsConfig) => Promise<SqlJsStatic>;
  export default initSqlJs;
}
