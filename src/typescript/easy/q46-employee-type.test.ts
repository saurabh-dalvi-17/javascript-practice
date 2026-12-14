import { describe, it, expect } from "vitest";
import { employees } from "./q46-employee-type";

describe("employees", () => {
  it("has exactly three employees", () => {
    expect(employees).toHaveLength(3);
  });
  it("gives every employee the right field types", () => {
    for (const e of employees) {
      expect(typeof e.id).toBe("number");
      expect(typeof e.name).toBe("string");
      expect(typeof e.role).toBe("string");
      expect(typeof e.salary).toBe("number");
    }
  });
  it("uses unique ids", () => {
    const ids = employees.map((e) => e.id);
    expect(new Set(ids).size).toBe(3);
  });
});
