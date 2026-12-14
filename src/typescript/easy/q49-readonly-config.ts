/**
 * Q49 (Easy, typescript): Use readonly on a config object and show what the compiler rejects.
 *
 * Run: npx vitest run src/typescript/easy/q49-readonly-config.test.ts
 */
// Make this config read-only so that assigning to its properties is a compile error
export const config = {
  baseUrl: "https://example.com",
  retries: 3,
};
