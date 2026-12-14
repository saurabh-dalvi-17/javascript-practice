import { describe, it, expect } from "vitest";
import { removeDuplicatesLoop, removeDuplicatesSet } from "./q07-remove-duplicates";

for (const [name, fn] of [
  ["removeDuplicatesLoop", removeDuplicatesLoop],
  ["removeDuplicatesSet", removeDuplicatesSet],
] as const) {
  describe(name, () => {
    it("removes duplicates", () => {
      expect(fn([1, 2, 2, 3, 3, 4])).toEqual([1, 2, 3, 4]);
    });
    it("keeps first-occurrence order", () => {
      expect(fn([3, 1, 3, 2, 1])).toEqual([3, 1, 2]);
    });
    it("handles an empty array", () => {
      expect(fn([])).toEqual([]);
    });
    it("does not mutate the input", () => {
      const input = [1, 1, 2];
      fn(input);
      expect(input).toEqual([1, 1, 2]);
    });
  });
}
