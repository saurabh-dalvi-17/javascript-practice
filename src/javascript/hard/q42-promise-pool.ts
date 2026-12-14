/**
 * Q42 (Hard, javascript): Run an array of async tasks with a concurrency limit of 3 (a promise pool).
 *
 * Run: npx vitest run src/javascript/hard/q42-promise-pool.test.ts
 */
// Run the tasks with at most `limit` running at the same time.
// Resolve with the results in the same order as `tasks`. Reject if any task rejects.
export async function runWithConcurrency<T>(tasks: Array<() => Promise<T>>, limit: number): Promise<T[]> {
  throw new Error("Not implemented");
}
