/**
 * Q33 (Hard, javascript): Process 10 IDs in batches of 3 with Promise.allSettled, returning only the fulfilled values.
 *
 * Run: npx vitest run src/javascript/hard/q33-process-in-batches.test.ts
 */
// Run `worker` on every id, `batchSize` at a time (finish a batch before starting the next).
// Return only the fulfilled values, in input order.
export async function processInBatches<R>(
  ids: number[],
  batchSize: number,
  worker: (id: number) => Promise<R>,
): Promise<R[]> {
  throw new Error("Not implemented");
}
