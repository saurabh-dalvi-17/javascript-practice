/**
 * Q45 (Easy, typescript): Add types to a function add(a, b) and show the compile error when you pass a string.
 *
 * Run: npx vitest run src/typescript/easy/q45-typed-add.test.ts
 */
// Add proper types. `npm run typecheck` fails until the `@ts-expect-error` line in the test is a real error.
export function add(a: any, b: any): any {
  throw new Error("Not implemented");
}
