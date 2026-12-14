/**
 * Q39 (Hard, javascript): Implement Function.prototype.bind, call and apply from scratch.
 *
 * Run: npx vitest run src/javascript/hard/q39-call-apply-bind.test.ts
 */
type AnyFn = (this: any, ...args: any[]) => any;

// Do NOT use Function.prototype.call / apply / bind inside these.
export function myCall(fn: AnyFn, thisArg: any, ...args: any[]): any {
  throw new Error("Not implemented");
}

export function myApply(fn: AnyFn, thisArg: any, args: any[] = []): any {
  throw new Error("Not implemented");
}

// Returns a new function with `this` fixed and any leading args pre-filled
export function myBind(fn: AnyFn, thisArg: any, ...boundArgs: any[]): (...args: any[]) => any {
  throw new Error("Not implemented");
}
