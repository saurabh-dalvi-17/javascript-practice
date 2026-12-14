import { describe, it, expect } from "vitest";
import { reverseString, reverseStringManual } from "./q01-reverse-string";

for (const [name, fn] of [
  ["reverseString", reverseString],
  ["reverseStringManual", reverseStringManual],
] as const) {
  describe(name, () => {
    it('reverses "hello"', () => {
      expect(fn("hello")).toBe("olleh");
    });
    it("handles an empty string", () => {
      expect(fn("")).toBe("");
    });
    it("handles a single character", () => {
      expect(fn("a")).toBe("a");
    });
    it("handles spaces and mixed case", () => {
      expect(fn("Ab c")).toBe("c bA");
    });
  });
}

describe("reverseStringManual", () => {
  it("does not call Array.prototype.reverse", () => {
    const original = Array.prototype.reverse;
    Array.prototype.reverse = function () {
      throw new Error("reverse() is not allowed");
    };
    let result: string | undefined;
    try {
      result = reverseStringManual("abc");
    } finally {
      Array.prototype.reverse = original;
    }
    expect(result).toBe("cba");
  });
});
