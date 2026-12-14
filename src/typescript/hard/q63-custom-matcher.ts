/**
 * Q63 (Hard, typescript): Write a custom expect.extend matcher toBeInRange and the declare global block so TypeScript recognises it.
 *
 * Run: npx vitest run src/typescript/hard/q63-custom-matcher.test.ts
 */
// 1. Implement the matcher. Return { pass, message } where message is a FUNCTION returning a string.
//    (When pass is false the message should say the value is not in range; mention the value.)
export function toBeInRange(received: number, floor: number, ceiling: number) {
  throw new Error("Not implemented");
}

// 2. Tell TypeScript about it by augmenting Vitest's types. Uncomment and complete:
//
// declare module "vitest" {
//   interface Assertion<T = any> {
//     toBeInRange(floor: number, ceiling: number): T;
//   }
//   interface AsymmetricMatchersContaining {
//     toBeInRange(floor: number, ceiling: number): any;
//   }
// }
