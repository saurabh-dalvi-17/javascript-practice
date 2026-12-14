/**
 * Q38 (Hard, javascript): Implement your own Promise.all.
 *
 * Run: npx vitest run src/javascript/hard/q38-my-promise-all.test.ts
 */
// Do NOT use Promise.all / allSettled / race / any inside this function.
// Results keep the input order; reject as soon as one input rejects; plain values are allowed.
export function myPromiseAll<T>(inputs: Array<T | Promise<T>>): Promise<T[]> {
  throw new Error("Not implemented");
}
