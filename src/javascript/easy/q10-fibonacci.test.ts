import { describe, it, expect } from "vitest";
import { fibonacci } from "./q10-fibonacci";

describe("fibonacci", () => {
  it("returns an empty array for 0 terms", () => {
    expect(fibonacci(0)).toEqual([]);
  });
  it("returns [0] for 1 term", () => {
    expect(fibonacci(1)).toEqual([0]);
  });
  it("returns [0, 1] for 2 terms", () => {
    expect(fibonacci(2)).toEqual([0, 1]);
  });
  it("returns the first 10 terms", () => {
    expect(fibonacci(10)).toEqual([0, 1, 1, 2, 3, 5, 8, 13, 21, 34]);
  });
});
