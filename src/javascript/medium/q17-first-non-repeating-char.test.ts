import { describe, it, expect } from "vitest";
import { firstNonRepeatingChar } from "./q17-first-non-repeating-char";

describe("firstNonRepeatingChar", () => {
  it('returns "w" for "swiss"', () => {
    expect(firstNonRepeatingChar("swiss")).toBe("w");
  });
  it("returns the first unique char, not the last", () => {
    expect(firstNonRepeatingChar("abcabcdx")).toBe("d");
  });
  it("returns undefined when every character repeats", () => {
    expect(firstNonRepeatingChar("aabb")).toBeUndefined();
  });
  it("returns undefined for an empty string", () => {
    expect(firstNonRepeatingChar("")).toBeUndefined();
  });
});
