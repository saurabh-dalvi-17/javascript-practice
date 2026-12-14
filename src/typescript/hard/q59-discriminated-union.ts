/**
 * Q59 (Hard, typescript): Write a discriminated union for Success | Failure results and a switch that narrows both cases.
 *
 * Run: npx vitest run src/typescript/hard/q59-discriminated-union.test.ts
 */
// Success<T>: { kind: "success"; value: T }
// Failure:    { kind: "failure"; error: string }
export type Success<T> = unknown;
export type Failure = unknown;
export type Result<T> = Success<T> | Failure;

// success -> "OK: <value>", failure -> "ERROR: <error>". Use a switch on `kind`.
export function handleResult<T>(result: Result<T>): string {
  throw new Error("Not implemented");
}
