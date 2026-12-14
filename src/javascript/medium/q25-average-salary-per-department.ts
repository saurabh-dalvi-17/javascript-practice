/**
 * Q25 (Medium, javascript): Average salary per department. Be careful with the sum and count fields here.
 *
 * Run: npx vitest run src/javascript/medium/q25-average-salary-per-department.test.ts
 */
export interface Staff {
  name: string;
  dept: string;
  salary: number;
}

export function averageSalaryByDepartment(staff: Staff[]): Record<string, number> {
  throw new Error("Not implemented");
}
