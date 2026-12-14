import { describe, it, expect } from "vitest";
import { areAnagrams } from "./q16-anagram";

describe("areAnagrams", () => {
  it("returns true for anagrams", () => {
    expect(areAnagrams("listen", "silent")).toBe(true);
  });
  it("is case-insensitive", () => {
    expect(areAnagrams("Listen", "Silent")).toBe(true);
  });
  it("returns false for different letters", () => {
    expect(areAnagrams("abc", "abd")).toBe(false);
  });
  it("returns false for different lengths", () => {
    expect(areAnagrams("a", "ab")).toBe(false);
  });
  it("compares letter counts, not just letter sets", () => {
    expect(areAnagrams("aab", "abb")).toBe(false);
  });
});
