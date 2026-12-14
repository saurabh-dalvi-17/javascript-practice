/**
 * Q51 (Medium, typescript): Write interface Admin extends User and a function that accepts either using a union type.
 *
 * Run: npx vitest run src/typescript/medium/q51-admin-extends-user.test.ts
 */
export interface User {
  id: number;
  name: string;
}

// Admin extends User and adds permissions: string[]
export interface Admin {}

// A User -> "Ann". An Admin -> "Bob (admin: read, write)"
export function describePerson(person: User | Admin): string {
  throw new Error("Not implemented");
}
