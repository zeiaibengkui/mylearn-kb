The JavaScript Promise's journey is a classic story of evolution, moving from a nascent academic concept to a foundational pillar of modern asynchronous programming. It's a narrative about solving the "Pyramid of Doom" of callbacks, creating standards, and ultimately making asynchronous code look and feel synchronous.

Here is a history of JavaScript Promises, along with the code that defines each era.

---

### 🌱 Prehistory: The Academic Roots (1976–2007)

The concept of a "promise" didn't originate in JavaScript. The term was first coined in a 1976 paper on functional programming by Daniel P. Friedman and David Wise. The idea later evolved into practical implementations, most notably in Python's **Twisted** library (introduced in 2002), which featured "Deferred" objects—the direct conceptual ancestor of JavaScript Promises.

### 🧱 The First JavaScript Implementations (2007–2009)

JavaScript's journey with Promises began in 2007. Inspired by Twisted, the **Dojo Toolkit** introduced `dojo.Deferred`, the first known JavaScript implementation of deferred objects.

This inspired **Kris Zyp** to propose the **CommonJS Promises/A** specification in 2009, the first attempt to standardize the behavior of Promises in JavaScript.

Around the same time, a major event shaped the ecosystem: **Ryan Dahl introduced Node.js** (2009). Initially, Node.js used Promises in its non-blocking APIs. However, it soon switched to the now-familiar **error-first callback** style, leaving a void for a Promises API that libraries would later fill.

### 📜 The Specification Wars (2011–2012)

As Promises grew in popularity, inconsistency became a major issue. The landscape was fragmented by different implementations.

- **jQuery's Deferred (2011):** With the release of jQuery 1.5, Promises were introduced to a massive audience. However, jQuery's implementation deviated significantly from the Promises/A spec. It had two critical flaws:
    1.  **Broken Chaining:** `.then()` did not return a new promise, making true chaining impossible.
    2.  **Broken Error Handling:** Exceptions thrown inside a `.then()` handler would bubble up to the global scope instead of being passed down the chain as a rejection. This made errors incredibly difficult to manage.

- **The Rise of Libraries:** To fill the gaps and provide a consistent API, several powerful libraries emerged.
    - **Q.js** by Kris Kowal was a prominent implementation of the CommonJS Promises/A spec.
    - **Bluebird** (released around 2013) became legendary for its **extreme performance**—it was once up to **100 times faster** than other implementations—and its rich feature set, including utilities for converting callback-based APIs to promises (promisification).

#### The "Callback Hell" Problem

The primary motivation for these libraries was to escape "Callback Hell" or the "Pyramid of Doom." When sequencing multiple asynchronous operations, callbacks forced developers into deeply nested, hard-to-read code:

```javascript
// The problem: Callback Hell
doSomething(function(result) {
  doSomethingElse(result, function(newResult) {
    doThirdThing(newResult, function(finalResult) {
      console.log(`Got the final result: ${finalResult}`);
    }, failureCallback);
  }, failureCallback);
}, failureCallback);
```


#### The Promise Solution: Chaining

Promises solved this by allowing flat, readable chains. Instead of nesting, each `.then()` returns a new promise, allowing you to pass the result along:

```javascript
// The solution: Promise Chaining
doSomething()
  .then(result => doSomethingElse(result))
  .then(newResult => doThirdThing(newResult))
  .then(finalResult => {
    console.log(`Got the final result: ${finalResult}`);
  })
  .catch(failureCallback); // One single error handler for the entire chain!
```


#### The "Deferred Anti-Pattern"

As libraries matured, a common anti-pattern emerged: the unnecessary creation of a new Promise to wrap an existing one. This "explicit construction" or "Deferred anti-pattern" adds needless complexity and can lead to swallowed errors.

```javascript
// The Deferred Anti-Pattern (Don't do this)
function getStuffDone(param) {
  var deferred = Q.defer(); // Creating a new deferred for no reason
  myPromiseFn(param + 1)
    .then(function(val) {
      deferred.resolve(val);
    })
    .catch(function(err) {
      deferred.reject(err);
    });
  return deferred.promise;
}

// The Correct Way
function getStuffDone(param) {
  return myPromiseFn(param + 1); // Just return the existing promise!
}
```


### ✅ The Specification Era: Promises/A+ (2012)

To resolve the inconsistencies between libraries like jQuery, Q, and when.js, the **Promises/A+** specification was created in 2012. Led by **Brian Cavalier**, with input from **Kris Kowal (Q)**, **Yehuda Katz (RSVP.js, TC39)**, and others, its goal was to create a rigorous, interoperable standard.

The two most critical improvements over the older Promises/A spec were:
1.  **Chaining:** Specifying the exact behavior of `then`, ensuring that returning a promise from a handler would correctly adopt its state.
2.  **Asynchronous Resolution:** Requiring that promise callbacks are always invoked asynchronously, ensuring a consistent execution order.

The Promises/A+ spec was a massive success and became the direct blueprint for native JavaScript Promises.

### 🏛️ Native Integration: ECMAScript 2015 (ES6)

The ultimate validation for the community's work came in **2015** when Promises were made a native feature of the JavaScript language in **ECMAScript 2015 (ES6)**. The native `Promise` object was modeled almost entirely on the Promises/A+ specification.

This meant developers no longer needed a library for basic promise functionality. The native implementation provided the standard `.then()`, `.catch()`, and `.finally()` methods, along with static helpers like `Promise.all()` and `Promise.race()`.

### 🚀 The Async/Await Revolution (2017+)

While native Promises were a huge step forward, they still required callbacks (`.then()`). The final piece of the puzzle was **`async`/`await`**, standardized in **ECMAScript 2017 (ES8)**.

This syntax is **syntactic sugar built on top of Promises**. It allows you to write asynchronous code that looks and behaves like synchronous code.

- An `async` function **automatically returns a Promise**.
- The `await` keyword **pauses the execution** of the `async` function until the Promise settles, returning its resolved value.

This finally made asynchronous code in JavaScript as readable and intuitive as synchronous code:

```javascript
// Before: Promise Chaining
function getUserData() {
  return fetchUser(userId)
    .then(user => fetchUserPosts(user.id))
    .then(posts => posts.filter(post => post.published))
    .catch(error => console.error(error));
}

// After: Async/Await
async function getUserData() {
  try {
    const user = await fetchUser(userId);
    const posts = await fetchUserPosts(user.id);
    const publishedPosts = posts.filter(post => post.published);
    return publishedPosts;
  } catch (error) {
    console.error(error);
  }
}
```


### 💎 Summary

The history of JavaScript Promises is a story of community-driven standardization solving a critical pain point. It evolved from the academic concept of futures, through experimental libraries like Dojo and jQuery, to a unified specification (Promises/A+) that was finally adopted as a native language feature. This foundation then enabled the creation of `async`/`await`, which remains the gold standard for writing clean, maintainable asynchronous JavaScript today.


Code:
```ts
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
```