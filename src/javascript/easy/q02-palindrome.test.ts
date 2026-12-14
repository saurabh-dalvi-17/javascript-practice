import { describe, it, expect } from "vitest";
import { isPalindrome } from "./q02-palindrome";

describe("isPalindrome", () => {
  it('returns true for "Madam" (ignores case)', () => {
    expect(isPalindrome("Madam")).toBe(true);
  });
  it("returns true for a lowercase palindrome", () => {
    expect(isPalindrome("racecar")).toBe(true);
  });
  it("returns false for a non-palindrome", () => {
    expect(isPalindrome("hello")).toBe(false);
  });
  it("treats an empty string and a single character as palindromes", () => {
    expect(isPalindrome("")).toBe(true);
    expect(isPalindrome("x")).toBe(true);
  });
  it("handles even-length palindromes", () => {
    expect(isPalindrome("abba")).toBe(true);
    expect(isPalindrome("abca")).toBe(false);
  });
});
