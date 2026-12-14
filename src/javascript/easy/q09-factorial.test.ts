import { describe, it, expect } from "vitest";
import { factorialLoop, factorialRecursive } from "./q09-factorial";

for (const [name, fn] of [
  ["factorialLoop", factorialLoop],
  ["factorialRecursive", factorialRecursive],
] as const) {
  describe(name, () => {
    it("returns 1 for 0 and 1", () => {
      expect(fn(0)).toBe(1);
      expect(fn(1)).toBe(1);
    });
    it("computes small factorials", () => {
      expect(fn(5)).toBe(120);
      expect(fn(10)).toBe(3628800);
    });
    it("throws for negative numbers", () => {
      expect(() => fn(-1)).toThrow();
    });
  });
}
