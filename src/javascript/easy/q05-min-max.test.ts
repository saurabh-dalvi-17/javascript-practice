import { describe, it, expect } from "vitest";
import { findMinMax } from "./q05-min-max";

describe("findMinMax", () => {
  it("finds min and max of a mixed array", () => {
    expect(findMinMax([3, 1, 4, 1, 5, 9, 2, 6])).toEqual({ min: 1, max: 9 });
  });
  it("handles negative numbers", () => {
    expect(findMinMax([-5, -1, -10])).toEqual({ min: -10, max: -1 });
  });
  it("handles a single element", () => {
    expect(findMinMax([7])).toEqual({ min: 7, max: 7 });
  });
  it("does not use Math.max or Math.min", () => {
    const { max, min } = Math;
    Math.max = () => {
      throw new Error("Math.max is not allowed");
    };
    Math.min = () => {
      throw new Error("Math.min is not allowed");
    };
    let result: { min: number; max: number } | undefined;
    try {
      result = findMinMax([2, 8, 4]);
    } finally {
      Math.max = max;
      Math.min = min;
    }
    expect(result).toEqual({ min: 2, max: 8 });
  });
});
