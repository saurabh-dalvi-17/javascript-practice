import { describe, it, expect } from "vitest";
import { add } from "./q45-typed-add";

describe("add", () => {
  it("adds two numbers", () => {
    expect(add(2, 3)).toBe(5);
    expect(add(-1, 1)).toBe(0);
  });
  it("is typed so strings are a compile error", () => {
    // @ts-expect-error - strings must be rejected by the compiler
    const bad = () => add("2", 3);
    expect(typeof bad).toBe("function");
  });
  it("returns a number type", () => {
    const result: number = add(1, 1);
    expect(result).toBe(2);
  });
});
