import { describe, it, expect } from "vitest";
import { averageSalaryByDepartment } from "./q25-average-salary-per-department";

describe("averageSalaryByDepartment", () => {
  it("averages salaries per department", () => {
    const staff = [
      { name: "A", dept: "QA", salary: 50000 },
      { name: "B", dept: "QA", salary: 70000 },
      { name: "C", dept: "Dev", salary: 90000 },
    ];
    expect(averageSalaryByDepartment(staff)).toEqual({ QA: 60000, Dev: 90000 });
  });
  it("handles fractional averages", () => {
    const staff = [
      { name: "A", dept: "Ops", salary: 10 },
      { name: "B", dept: "Ops", salary: 15 },
    ];
    expect(averageSalaryByDepartment(staff).Ops).toBeCloseTo(12.5);
  });
  it("returns an empty object for no staff", () => {
    expect(averageSalaryByDepartment([])).toEqual({});
  });
});
