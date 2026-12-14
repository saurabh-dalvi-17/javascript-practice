import { describe, it, expect } from "vitest";
import { swap } from "./q12-swap-variables";

describe("swap", () => {
  it("swaps two numbers", () => {
    expect(swap(1, 2)).toEqual([2, 1]);
  });
  it("handles negatives and zero", () => {
    expect(swap(-5, 0)).toEqual([0, -5]);
  });
  it("handles equal values", () => {
    expect(swap(4, 4)).toEqual([4, 4]);
  });
});
