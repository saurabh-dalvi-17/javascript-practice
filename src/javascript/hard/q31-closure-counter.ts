/**
 * Q31 (Hard, javascript): Write a counter using a closure, where count can't be accessed from outside.
 *
 * Run: npx vitest run src/javascript/hard/q31-closure-counter.test.ts
 */
export interface Counter {
  increment(): number;
  decrement(): number;
  getCount(): number;
}

// `count` must live in the closure, not on the returned object
export function createCounter(initial = 0): Counter {
  throw new Error("Not implemented");
}
