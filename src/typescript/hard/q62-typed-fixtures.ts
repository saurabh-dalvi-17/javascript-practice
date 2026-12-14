/**
 * Q62 (Hard, typescript): Build typed Playwright fixtures with base.extend<{ loginPage: LoginPage; apiClient: ApiClient }>().
 *
 * Run: npx vitest run src/typescript/hard/q62-typed-fixtures.test.ts
 */
// Playwright's own base.extend needs the Playwright test runner, so this exercise uses a tiny
// stand-in with the same idea: a typed map of fixture factories that is resolved into a typed object.
// (Once this passes, repeat the pattern with the real base.extend in a Playwright project.)

// One factory per fixture; each may be sync or async
export type FixtureDefs<F> = unknown;

// Resolve every factory and return an object with the resolved values, typed as F
export async function buildFixtures<F>(defs: FixtureDefs<F>): Promise<F> {
  throw new Error("Not implemented");
}
