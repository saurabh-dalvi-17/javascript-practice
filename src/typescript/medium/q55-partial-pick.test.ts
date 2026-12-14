import { describe, it, expect } from "vitest";
import { updateEmployee, employeeSummary, type Employee } from "./q55-partial-pick";

const base: Employee = { id: 1, name: "Ann", role: "QA", salary: 50000 };

describe("updateEmployee", () => {
  it("applies partial changes", () => {
    expect(updateEmployee(base, { role: "SDET", salary: 60000 })).toEqual({
      id: 1,
      name: "Ann",
      role: "SDET",
      salary: 60000,
    });
  });
  it("does not mutate the original", () => {
    updateEmployee(base, { name: "Changed" });
    expect(base.name).toBe("Ann");
  });
  it("returns an equal copy when there are no changes", () => {
    const copy = updateEmployee(base, {});
    expect(copy).toEqual(base);
    expect(copy).not.toBe(base);
  });
  it("only accepts known fields at compile time", () => {
    // @ts-expect-error - "age" is not an Employee field
    const bad = () => updateEmployee(base, { age: 30 });
    expect(typeof bad).toBe("function");
  });
});

describe("employeeSummary", () => {
  it("returns only id and name", () => {
    expect(employeeSummary(base)).toEqual({ id: 1, name: "Ann" });
  });
  it("is typed so other fields are not available", () => {
    const summary = employeeSummary(base);
    // @ts-expect-error - salary is not part of the summary type
    const salary = summary.salary;
    expect(salary).toBeUndefined();
  });
});
