/**
 * demo.ts — one file, three deferred/promise styles
 *
 * ① modern async/await         (native Promise)
 * ② custom Deferred            (Promises/A+-style hand-rolled)
 * ③ jQuery Deferred            (loaded from jsDelivr as ESM)
 *
 * ── how to run ────────────────────────────────────────────────
 *   tsconfig.json (minimal):
 *     { "compilerOptions": {
 *         "target": "es2022",
 *         "module": "esnext",
 *         "moduleResolution": "bundler",
 *         "lib": ["es2022", "dom"],
 *         "outDir": "dist",
 *         "strict": true
 *     }}
 *
 *   npx tsc
 *
 *   then, in a browser (jQuery needs a DOM):
 *     <!doctype html><meta charset="utf-8">
 *     <script type="module" src="./dist/demo.js"></script>
 *     open DevTools → Console
 *
 *   Node shortcut (jQuery section auto-skips):
 *     npx tsx demo.ts
 * ──────────────────────────────────────────────────────────────
 */

// ───────────────────────────────────────────────────────────────
// 1. Custom Deferred  (the classic resolve-later pattern)
// ───────────────────────────────────────────────────────────────

interface Deferred<T> {
  promise: Promise<T>;
  resolve: (value: T | PromiseLike<T>) => void;
  reject: (reason?: unknown) => void;
}

function createDeferred<T>(): Deferred<T> {
  let resolve!: (value: T | PromiseLike<T>) => void;
  let reject!: (reason?: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

function customDelay<T>(ms: number, value: T): Promise<T> {
  const d = createDeferred<T>();
  setTimeout(() => d.resolve(value), ms);
  return d.promise;
}

async function customDeferredDemo(): Promise<void> {
  console.log("\n=== 2. custom Deferred ===");
  const t0 = Date.now();
  const a = await customDelay(100, "custom");
  const b = await customDelay(100, "deferred");
  console.log(`  "${a} ${b}" in ~${Date.now() - t0}ms`);
}

// ───────────────────────────────────────────────────────────────
// 2. Modern async/await  (native Promise, baseline)
// ───────────────────────────────────────────────────────────────

const delay = <T>(ms: number, value: T): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));

async function modernDemo(): Promise<void> {
  console.log("\n=== 1. modern async/await ===");
  const t0 = Date.now();
  const a = await delay(100, "async");
  const b = await delay(100, "await");
  console.log(`  "${a} ${b}" in ~${Date.now() - t0}ms`);
}

// ───────────────────────────────────────────────────────────────
// 3. jQuery Deferred  (jsDelivr ESM build — no <script> tag needed)
// ───────────────────────────────────────────────────────────────

async function jqueryDeferredDemo(): Promise<void> {
  if (typeof window === "undefined") {
    console.log("\n=== 3. jQuery Deferred — skipped (no DOM) ===");
    return;
  }
  console.log("\n=== 3. jQuery Deferred (jsDelivr) ===");

  // @ts-ignore — remote ESM, no local type declarations
  const { default: $ } =
    await import("https://cdn.jsdelivr.net/npm/jquery@3.7.1/+esm");

  console.log(`  jQuery ${$.fn.jquery}`);

  // Bridge: jQuery Deferred → awaitable (it's thenable, so await just works)
  const jqDelay = <T>(ms: number, value: T): Promise<T> => {
    const d = $.Deferred<T>();
    setTimeout(() => d.resolve(value), ms);
    return d.promise();
  };

  const t0 = Date.now();
  const a = await jqDelay(100, "jquery");
  const b = await jqDelay(100, "deferred");
  console.log(`  "${a} ${b}" in ~${Date.now() - t0}ms`);

  // Old-school .done()
  await new Promise<void>((resolve) => {
    const d = $.Deferred<void>();
    d.promise().done(() => {
      console.log("  .done() callback fired");
      resolve();
    });
    d.resolve();
  });

  // Old-school .fail()
  try {
    await new Promise<void>((_, reject) => {
      const d = $.Deferred<void>();
      d.promise().fail(reject);
      d.reject("boom");
    });
  } catch (err) {
    console.log(`  .fail() caught: ${err}`);
  }
}

// ───────────────────────────────────────────────────────────────
// 4. Run everything
// ───────────────────────────────────────────────────────────────

(async () => {
  try {
    await modernDemo();
    await customDeferredDemo();
    await jqueryDeferredDemo();
    console.log("\n✅ all demos finished");
  } catch (err) {
    console.error("fatal:", err);
  }
})();

const func = (input, callback) => callback(input / 2);
func(1, console.log);

const funcModern = (x) =>
  new Promise((resolve, reject) => {
    if (x == 0) reject("x cannot be 0");
    else resolve(1 / x);
  });

console.log(await funcModern(0.5));
