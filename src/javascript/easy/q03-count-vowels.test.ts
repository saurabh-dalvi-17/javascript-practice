import { describe, it, expect } from "vitest";
import { countVowels } from "./q03-count-vowels";

describe("countVowels", () => {
  it('counts vowels in "hello"', () => {
    expect(countVowels("hello")).toBe(2);
  });
  it("is case-insensitive", () => {
    expect(countVowels("AEIOU")).toBe(5);
    expect(countVowels("Education")).toBe(5);
  });
  it("returns 0 when there are no vowels", () => {
    expect(countVowels("rhythm")).toBe(0);
    expect(countVowels("")).toBe(0);
  });
  it("ignores spaces and punctuation", () => {
    expect(countVowels("Hi, there!")).toBe(3);
  });
});
