import { describe, it, expect } from "vitest";
import { longestWord } from "./q27-longest-word";

describe("longestWord", () => {
  it("finds the longest word", () => {
    expect(longestWord("I love programming")).toEqual({ word: "programming", length: 11 });
  });
  it("returns the first one on a tie", () => {
    expect(longestWord("The quick brown fox")).toEqual({ word: "quick", length: 5 });
  });
  it("handles a single word", () => {
    expect(longestWord("playwright")).toEqual({ word: "playwright", length: 10 });
  });
  it("handles an empty string", () => {
    expect(longestWord("")).toEqual({ word: "", length: 0 });
  });
  it("copes with extra spaces", () => {
    expect(longestWord("  hi   there  ")).toEqual({ word: "there", length: 5 });
  });
});
