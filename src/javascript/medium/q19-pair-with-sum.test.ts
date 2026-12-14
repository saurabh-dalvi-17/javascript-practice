import { describe, it, expect } from "vitest";
import { findPairBruteForce, findPairWithMap } from "./q19-pair-with-sum";

for (const [name, fn] of [
  ["findPairBruteForce", findPairBruteForce],
  ["findPairWithMap", findPairWithMap],
] as const) {
  describe(name, () => {
    it("finds [0, 1] for [2,7,11,15] with target 9", () => {
      expect(fn([2, 7, 11, 15], 9)).toEqual([0, 1]);
    });
    it("finds a pair that is not at the start", () => {
      expect(fn([3, 2, 4], 6)).toEqual([1, 2]);
    });
    it("handles two equal values", () => {
      expect(fn([3, 3], 6)).toEqual([0, 1]);
    });
    it("does not reuse the same element twice", () => {
      expect(fn([3, 5], 6)).toBeUndefined();
    });
    it("returns undefined when there is no pair", () => {
      expect(fn([1, 2, 3], 100)).toBeUndefined();
      expect(fn([], 5)).toBeUndefined();
    });
  });
}
