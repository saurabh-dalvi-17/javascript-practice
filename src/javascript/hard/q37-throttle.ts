/**
 * Q37 (Hard, javascript): Implement throttle(fn, limit).
 *
 * Run: npx vitest run src/javascript/hard/q37-throttle.test.ts
 */
// Leading-edge throttle: run fn immediately, then ignore calls until `limit` ms have passed.
export function throttle<A extends unknown[]>(fn: (...args: A) => void, limit: number): (...args: A) => void {
  throw new Error("Not implemented");
}
