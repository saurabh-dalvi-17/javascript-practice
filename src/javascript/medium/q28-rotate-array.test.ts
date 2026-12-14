import { describe, it, expect } from "vitest";
import { rotateRight } from "./q28-rotate-array";

describe("rotateRight", () => {
  it("rotates by k", () => {
    expect(rotateRight([1, 2, 3, 4, 5], 2)).toEqual([4, 5, 1, 2, 3]);
  });
  it("returns the same order for k = 0", () => {
    expect(rotateRight([1, 2, 3], 0)).toEqual([1, 2, 3]);
  });
  it("wraps when k is larger than the length", () => {
    expect(rotateRight([1, 2, 3, 4, 5], 7)).toEqual([4, 5, 1, 2, 3]);
  });
  it("handles an empty array", () => {
    expect(rotateRight([], 3)).toEqual([]);
  });
  it("does not mutate the input", () => {
    const input = [1, 2, 3];
    rotateRight(input, 1);
    expect(input).toEqual([1, 2, 3]);
  });
});
