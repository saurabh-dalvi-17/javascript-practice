/**
 * Q35 (Hard, javascript): Fetch every page of a paginated API until hasNext is false, and return one flat array.
 *
 * Run: npx vitest run src/javascript/hard/q35-fetch-all-pages.test.ts
 */
export interface Page<T> {
  data: T[];
  hasNext: boolean;
}

// Start at page 1 and keep going while hasNext is true. Return all items in one flat array.
export async function fetchAllPages<T>(fetchPage: (page: number) => Promise<Page<T>>): Promise<T[]> {
  throw new Error("Not implemented");
}
