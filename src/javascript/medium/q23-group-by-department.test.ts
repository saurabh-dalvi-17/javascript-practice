import { describe, it, expect } from "vitest";
import { groupByDepartment } from "./q23-group-by-department";

describe("groupByDepartment", () => {
  it("groups names by department", () => {
    const employees = [
      { name: "A", dept: "QA" },
      { name: "B", dept: "Dev" },
      { name: "C", dept: "QA" },
    ];
    expect(groupByDepartment(employees)).toEqual({ QA: ["A", "C"], Dev: ["B"] });
  });
  it("returns an empty object for no employees", () => {
    expect(groupByDepartment([])).toEqual({});
  });
  it("keeps insertion order within a department", () => {
    const employees = [
      { name: "Z", dept: "Ops" },
      { name: "Y", dept: "Ops" },
    ];
    expect(groupByDepartment(employees).Ops).toEqual(["Z", "Y"]);
  });
});
