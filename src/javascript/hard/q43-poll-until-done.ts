/**
 * Q43 (Hard, javascript): Write a function that polls an endpoint every second until the status is "DONE" or a 30-second timeout hits.
 *
 * Run: npx vitest run src/javascript/hard/q43-poll-until-done.test.ts
 */
export interface PollOptions {
  intervalMs?: number; // default 1000
  timeoutMs?: number; // default 30000
}

// Call `check` repeatedly, waiting intervalMs between calls.
// Resolve with "DONE" as soon as check() returns "DONE".
// If timeoutMs is exceeded first, reject with an Error whose message contains "timed out".
export async function pollUntilDone(check: () => Promise<string>, options: PollOptions = {}): Promise<string> {
  throw new Error("Not implemented");
}
