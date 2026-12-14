import { describe, it, expect } from "vitest";
import { mostFrequent } from "./q21-most-frequent";

describe("mostFrequent", () => {
  it("finds the most frequent number", () => {
    expect(mostFrequent([1, 3, 3, 2, 3, 1])).toBe(3);
  });
  it("works with strings", () => {
    expect(mostFrequent(["a", "b", "b", "c"])).toBe("b");
  });
  it("works with a single element", () => {
    expect(mostFrequent([42])).toBe(42);
  });
  it("returns undefined for an empty array", () => {
    expect(mostFrequent([])).toBeUndefined();
  });
});
