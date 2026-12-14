import { describe, it, expect } from "vitest";
import { capitalizeWords } from "./q22-capitalize-words";

describe("capitalizeWords", () => {
  it("capitalizes every word", () => {
    expect(capitalizeWords("hello world")).toBe("Hello World");
  });
  it("handles a single word", () => {
    expect(capitalizeWords("a")).toBe("A");
    expect(capitalizeWords("playwright")).toBe("Playwright");
  });
  it("keeps already capitalised words", () => {
    expect(capitalizeWords("Hello World")).toBe("Hello World");
  });
  it("preserves multiple spaces", () => {
    expect(capitalizeWords("hello  world")).toBe("Hello  World");
  });
  it("handles an empty string", () => {
    expect(capitalizeWords("")).toBe("");
  });
});
