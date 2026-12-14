import { describe, it, expect } from "vitest";
import { flattenArray } from "./q26-flatten-array";

describe("flattenArray", () => {
  it("flattens deeply nested arrays", () => {
    expect(flattenArray([1, [2, [3, [4]]]])).toEqual([1, 2, 3, 4]);
  });
  it("returns a flat array unchanged", () => {
    expect(flattenArray([1, 2, 3])).toEqual([1, 2, 3]);
  });
  it("handles empty nested arrays", () => {
    expect(flattenArray([])).toEqual([]);
    expect(flattenArray([[], [[]]])).toEqual([]);
  });
  it("preserves order", () => {
    expect(flattenArray([[1, 2], 3, [[4], 5]])).toEqual([1, 2, 3, 4, 5]);
  });
  it("does not call Array.prototype.flat", () => {
    const original = Array.prototype.flat;
    Array.prototype.flat = function () {
      throw new Error("flat() is not allowed");
    };
    let result: number[] | undefined;
    try {
      result = flattenArray([1, [2]]);
    } finally {
      Array.prototype.flat = original;
    }
    expect(result).toEqual([1, 2]);
  });
});
