/**
 * Q41 (Hard, javascript): Implement memoize(fn) and use it for Fibonacci.
 *
 * Run: npx vitest run src/javascript/hard/q41-memoize.test.ts
 */
// Cache results by arguments: calling with the same arguments again must not call fn again
export function memoize<A extends unknown[], R>(fn: (...args: A) => R): (...args: A) => R {
  throw new Error("Not implemented");
}

// fibonacciMemo(0) = 0, fibonacciMemo(1) = 1, fibonacciMemo(10) = 55.
// Use memoize so that fibonacciMemo(50) is instant.
export function fibonacciMemo(n: number): number {
  throw new Error("Not implemented");
}
