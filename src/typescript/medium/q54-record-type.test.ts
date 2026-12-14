import { describe, it, expect } from "vitest";
import { sumScores, highestScorer, type Scores } from "./q54-record-type";

describe("sumScores", () => {
  it("sums all scores", () => {
    expect(sumScores({ ann: 10, bob: 20, cy: 5 })).toBe(35);
  });
  it("returns 0 for no scores", () => {
    expect(sumScores({})).toBe(0);
  });
});

describe("highestScorer", () => {
  it("returns the name with the highest score", () => {
    expect(highestScorer({ ann: 10, bob: 20, cy: 5 })).toBe("bob");
  });
  it("returns undefined when empty", () => {
    expect(highestScorer({})).toBeUndefined();
  });
});

describe("Scores type", () => {
  it("only allows number values at compile time", () => {
    // @ts-expect-error - values must be numbers
    const bad: Scores = { ann: "ten" };
    expect(bad).toBeDefined();
  });
});
