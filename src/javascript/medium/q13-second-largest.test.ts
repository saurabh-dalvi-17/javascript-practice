import { describe, it, expect } from "vitest";
import { secondLargest } from "./q13-second-largest";

describe("secondLargest", () => {
  it("finds the second largest", () => {
    expect(secondLargest([5, 1, 9, 3])).toBe(5);
  });
  it("ignores duplicates of the maximum", () => {
    expect(secondLargest([9, 9, 5])).toBe(5);
  });
  it("handles negatives", () => {
    expect(secondLargest([-1, -5, -3])).toBe(-3);
  });
  it("returns undefined when there is no second distinct value", () => {
    expect(secondLargest([4])).toBeUndefined();
    expect(secondLargest([4, 4])).toBeUndefined();
    expect(secondLargest([])).toBeUndefined();
  });
  it("does not mutate the input or sort it", () => {
    const input = [3, 1, 2];
    secondLargest(input);
    expect(input).toEqual([3, 1, 2]);
  });
});
