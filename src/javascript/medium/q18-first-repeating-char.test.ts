import { describe, it, expect } from "vitest";
import { firstRepeatingChar } from "./q18-first-repeating-char";

describe("firstRepeatingChar", () => {
  it('returns "b" for "abcdbe"', () => {
    expect(firstRepeatingChar("abcdbe")).toBe("b");
  });
  it("returns the char whose repeat appears first", () => {
    expect(firstRepeatingChar("abba")).toBe("b");
    expect(firstRepeatingChar("aabb")).toBe("a");
  });
  it("returns undefined when there are no repeats", () => {
    expect(firstRepeatingChar("abc")).toBeUndefined();
    expect(firstRepeatingChar("")).toBeUndefined();
  });
});
