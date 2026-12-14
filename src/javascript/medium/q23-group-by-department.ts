/**
 * Q23 (Medium, javascript): Group employees by department using reduce: [{name:"A", dept:"QA"}, ...] -> {QA:["A","C"], Dev:["B"]}.
 *
 * Run: npx vitest run src/javascript/medium/q23-group-by-department.test.ts
 */
export interface Employee {
  name: string;
  dept: string;
}

// Use reduce
export function groupByDepartment(employees: Employee[]): Record<string, string[]> {
  throw new Error("Not implemented");
}
