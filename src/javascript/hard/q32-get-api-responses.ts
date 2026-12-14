/**
 * Q32 (Hard, javascript): Write getApiResponses(urls) that fires all requests concurrently and returns { success: [...], failed: [...] }.
 *
 * Run: npx vitest run src/javascript/hard/q32-get-api-responses.test.ts
 */
export interface ApiSuccess {
  url: string;
  data: unknown;
}
export interface ApiFailure {
  url: string;
  error: string; // the error message
}

// `fetcher` is injected so the function can be tested without a network.
// All requests must start at the same time. Keep the results in the same order as `urls`.
export async function getApiResponses(
  urls: string[],
  fetcher: (url: string) => Promise<unknown>,
): Promise<{ success: ApiSuccess[]; failed: ApiFailure[] }> {
  throw new Error("Not implemented");
}
