import { describe, it, expect } from "vitest";
import { commonElements, unionOfArrays } from "./q20-common-and-union";

const sortNum = (arr: number[]) => [...arr].sort((x, y) => x - y);

describe("commonElements", () => {
  it("returns the shared elements", () => {
    expect(sortNum(commonElements([1, 2, 3, 4], [3, 4, 5]))).toEqual([3, 4]);
  });
  it("returns each shared element once", () => {
    expect(sortNum(commonElements([1, 2, 2, 3], [2, 3, 3]))).toEqual([2, 3]);
  });
  it("returns an empty array when nothing is shared", () => {
    expect(commonElements([1, 2], [3, 4])).toEqual([]);
    expect(commonElements([], [1])).toEqual([]);
  });
});

describe("unionOfArrays", () => {
  it("merges without duplicates", () => {
    expect(sortNum(unionOfArrays([1, 2, 3], [3, 4, 5]))).toEqual([1, 2, 3, 4, 5]);
  });
  it("removes duplicates inside a single array too", () => {
    expect(sortNum(unionOfArrays([1, 1, 2], [2, 2]))).toEqual([1, 2]);
  });
  it("handles empty arrays", () => {
    expect(unionOfArrays([], [])).toEqual([]);
  });
});
