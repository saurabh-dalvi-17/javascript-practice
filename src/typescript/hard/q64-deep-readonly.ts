/**
 * Q64 (Hard, typescript): Write a type DeepReadonly<T> that makes every nested property readonly.
 *
 * Run: npx vitest run src/typescript/hard/q64-deep-readonly.test.ts
 */
// Every nested property (and array) must become readonly
export type DeepReadonly<T> = T;

// Freeze the value recursively at runtime and return it typed as DeepReadonly<T>
export function deepFreeze<T>(value: T): DeepReadonly<T> {
  throw new Error("Not implemented");
}
