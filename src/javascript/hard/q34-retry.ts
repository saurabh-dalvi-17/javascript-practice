/**
 * Q34 (Hard, javascript): Write retry(fn, attempts, delayMs) that retries a failing async function and doesn't wait after the last attempt.
 *
 * Run: npx vitest run src/javascript/hard/q34-retry.test.ts
 */
// Call fn up to `attempts` times. Wait `delayMs` between attempts, but NOT after the last one.
// Resolve with the first success; if every attempt fails, reject with the last error.
export async function retry<T>(fn: () => Promise<T>, attempts: number, delayMs: number): Promise<T> {
  throw new Error("Not implemented");
}
