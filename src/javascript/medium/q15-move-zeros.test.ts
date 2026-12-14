import { describe, it, expect } from "vitest";
import { moveZerosToEnd } from "./q15-move-zeros";

describe("moveZerosToEnd", () => {
  it("moves zeros to the end", () => {
    expect(moveZerosToEnd([0, 1, 0, 3, 12])).toEqual([1, 3, 12, 0, 0]);
  });
  it("leaves arrays without zeros unchanged", () => {
    expect(moveZerosToEnd([1, 2, 3])).toEqual([1, 2, 3]);
  });
  it("handles all zeros and empty arrays", () => {
    expect(moveZerosToEnd([0, 0, 0])).toEqual([0, 0, 0]);
    expect(moveZerosToEnd([])).toEqual([]);
  });
  it("keeps the order of non-zero values", () => {
    expect(moveZerosToEnd([4, 0, 2, 0, 9])).toEqual([4, 2, 9, 0, 0]);
  });
});
