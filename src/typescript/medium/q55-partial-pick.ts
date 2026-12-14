/**
 * Q55 (Medium, typescript): Use Partial<Employee> for an update function and Pick<Employee, "id" | "name"> for a summary.
 *
 * Run: npx vitest run src/typescript/medium/q55-partial-pick.test.ts
 */
export interface Employee {
  id: number;
  name: string;
  role: string;
  salary: number;
}

// Return a NEW employee with the changes applied (do not mutate the original)
export function updateEmployee(employee: Employee, changes: any): Employee {
  throw new Error("Not implemented");
}

// Return only { id, name }
export function employeeSummary(employee: Employee): any {
  throw new Error("Not implemented");
}
