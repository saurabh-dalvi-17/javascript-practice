/**
 * Q47 (Easy, typescript): Create an enum for Environment (QA, SIT, UAT) and write a function that returns a base URL for each one.
 *
 * Run: npx vitest run src/typescript/easy/q47-environment-enum.test.ts
 */
// A string enum with members QA = "QA", SIT = "SIT", UAT = "UAT"
export enum Environment {}

// Each URL must contain the lowercase environment name (e.g. https://qa.example.com) and be unique
export function getBaseUrl(env: Environment): string {
  throw new Error("Not implemented");
}
