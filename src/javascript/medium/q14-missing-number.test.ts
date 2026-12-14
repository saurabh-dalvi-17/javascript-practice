import { describe, it, expect } from "vitest";
import { findMissingNumber } from "./q14-missing-number";

describe("findMissingNumber", () => {
  it("finds the missing number in [1,2,3,5,6]", () => {
    expect(findMissingNumber([1, 2, 3, 5, 6])).toBe(4);
  });
  it("works when the range does not start at 1", () => {
    expect(findMissingNumber([12, 13, 15, 16, 17])).toBe(14);
  });
  it("works for unsorted input", () => {
    expect(findMissingNumber([6, 2, 1, 3, 5])).toBe(4);
  });
  it("returns undefined when nothing is missing", () => {
    expect(findMissingNumber([1, 2, 3, 4])).toBeUndefined();
  });
});
