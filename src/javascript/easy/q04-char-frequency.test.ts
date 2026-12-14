import { describe, it, expect } from "vitest";
import { charFrequency } from "./q04-char-frequency";

describe("charFrequency", () => {
  it('counts characters in "banana"', () => {
    expect(charFrequency("banana")).toEqual({ b: 1, a: 3, n: 2 });
  });
  it("returns an empty object for an empty string", () => {
    expect(charFrequency("")).toEqual({});
  });
  it("is case-sensitive and counts spaces", () => {
    expect(charFrequency("aA a")).toEqual({ a: 2, A: 1, " ": 1 });
  });
  it("handles a single repeated character", () => {
    expect(charFrequency("zzzz")).toEqual({ z: 4 });
  });
});
