/**
 * Q57 (Hard, typescript): Write a generic ApiResponse<T> interface and use it for both User and Employee responses.
 *
 * Run: npx vitest run src/typescript/hard/q57-api-response-generic.test.ts
 */
export interface User {
  id: number;
  name: string;
}
export interface Employee {
  id: number;
  name: string;
  department: string;
}

// ApiResponse<T> has: status (number), data (T), message? (string)
export interface ApiResponse {}

// Wrap data in a successful response: { status: 200, data }
export function wrapResponse(data: any): any {
  throw new Error("Not implemented");
}
