/**
 * Q26 (Medium, javascript): Flatten a nested array without flat(): [1,[2,[3,[4]]]] -> [1,2,3,4].
 *
 * Run: npx vitest run src/javascript/medium/q26-flatten-array.test.ts
 */
export type Nested = (number | Nested)[];

// Do NOT use Array.prototype.flat
export function flattenArray(arr: Nested): number[] {
  throw new Error("Not implemented");
}
