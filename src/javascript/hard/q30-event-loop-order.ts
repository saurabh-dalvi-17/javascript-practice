/**
 * Q30 (Hard, javascript): Predict the order of output for console.log, setTimeout(0), Promise.resolve().then and process.nextTick mixed together.
 *
 * Run: npx vitest run src/javascript/hard/q30-event-loop-order.test.ts
 */
// Record the order in which these four things run, then resolve with the array:
//   1. a synchronous push of "sync"
//   2. process.nextTick(() => push "nextTick")
//   3. Promise.resolve().then(() => push "promise")
//   4. setTimeout(() => push "timeout", 0)   <- resolve after this one
//
// Hint: start everything from inside a setImmediate callback. Inside a promise job the
// microtask queue drains before the nextTick queue, so the order is only deterministic
// when you start from a macrotask.
export function eventLoopOrder(): Promise<string[]> {
  throw new Error("Not implemented");
}
