import { describe, it, expect } from "vitest";
import { sumEvenNumbers } from "./q06-sum-even-numbers";

describe("sumEvenNumbers", () => {
  it("sums only the even numbers", () => {
    expect(sumEvenNumbers([1, 2, 3, 4, 5, 6])).toBe(12);
  });
  it("returns 0 for an empty array", () => {
    expect(sumEvenNumbers([])).toBe(0);
  });
  it("returns 0 when there are no even numbers", () => {
    expect(sumEvenNumbers([1, 3, 5])).toBe(0);
  });
  it("handles negative even numbers and zero", () => {
    expect(sumEvenNumbers([-2, -4, 0, 1])).toBe(-6);
  });
});
