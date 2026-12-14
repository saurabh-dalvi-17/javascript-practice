/**
 * Q50 (Medium, typescript): Define an interface User and a function getUser(id): Promise<User> that fetches from an API.
 *
 * Run: npx vitest run src/typescript/medium/q50-get-user.test.ts
 */
export interface User {
  id: number;
  name: string;
  email: string;
}

export type FetchFn = (url: string) => Promise<{ ok: boolean; status: number; json(): Promise<unknown> }>;

// Fetch `/api/users/${id}` with the injected fetchFn and return the User.
// If the response is not ok, throw an Error whose message contains the status code.
export async function getUser(id: number, fetchFn: FetchFn): Promise<User> {
  throw new Error("Not implemented");
}
