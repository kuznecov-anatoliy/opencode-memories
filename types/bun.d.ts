// Minimal ambient declaration for the slice of the `Bun` global that this repo uses.
//
// PROVENANCE — the only call sites in the whole repository are:
//   scripts/event-hook.test.ts:126  new Bun.Transpiler({ loader: "ts", target: "esnext" })
//   scripts/event-hook.test.ts:127  transpiler.transformSync(HARNESS_TS)  ->  HARNESS_JS
//   scripts/event-hook.test.ts:128  new Function("__deps", HARNESS_JS)
// src/memories.ts (the shipped plugin) contains ZERO references to `Bun`; the
// transpiler is a test-harness-only device used to type-erase the plugin source
// and run it against stub collaborators.
//
// WHY THIS FILE EXISTS: `@types/bun` / `bun-types` are NOT installed and must not
// be — the plugin itself is pure Node (`tsconfig.json` pins `"types": ["node"]`).
// Without this file, `tsc` would report TS2304 "Cannot find name 'Bun'" as soon as
// `scripts/**/*.ts` entered the typecheck program.
//
// THIS IS NOT A RE-EXPORT. It is a hand-written, deliberately minimal surface
// covering exactly the members listed above — no more, no less. It is NOT
// auto-generated from bun-types and it does not claim to describe the Bun
// runtime. If a test starts using another Bun API, add that member here
// explicitly, with its call site in the comment, rather than loosening this file.
//
// Two deliberate strictness choices:
//   * `transformSync` returns `string`, not `string | undefined`, because
//     line 128 passes the result straight to `new Function(...)`, which
//     requires a `string`.
//   * `loader` and `target` are closed string-literal unions, so a typo or a
//     wrong-typed value is a compile error rather than a silent runtime
//     misconfiguration. Neither union contains a catch-all `string` member and
//     nothing here is `any`.
//
// No top-level `import`/`export` below: this is a global script file, so the
// declarations are ambient and no `declare global` wrapper is needed (and an
// accompanying `declare const Bun` would be a duplicate identifier).

declare namespace Bun {
  interface TranspilerOptions {
    /** Module/loader specifier for the input source. Only "ts" is used here. */
    loader?: "js" | "jsx" | "ts" | "tsx" | "json" | "toml" | "text" | "wasm" | "napi";
    /** Compilation target for the emitted JavaScript. Only "esnext" is used here. */
    target?:
      | "bun"
      | "node"
      | "browser"
      | "deno"
      | "esnext"
      | "es2015"
      | "es2016"
      | "es2017"
      | "es2018"
      | "es2019"
      | "es2020"
      | "es2021"
      | "es2022"
      | "es2023"
      | "es2024"
      | "experimentalDecorators";
  }

  class Transpiler {
    constructor(options?: TranspilerOptions);
    /** Strip types from `code`, returning the emitted JavaScript source. */
    transformSync(code: string): string;
  }
}
