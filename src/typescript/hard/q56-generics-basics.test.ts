import { describe, it, expect } from "vitest";
import { identity, getFirst } from "./q56-generics-basics";

describe("identity", () => {
  it("returns the same value", () => {
    expect(identity(5)).toBe(5);
    expect(identity("a")).toBe("a");
    const obj = { x: 1 };
    expect(identity(obj)).toBe(obj);
  });
  it("keeps the type (no any)", () => {
    // @ts-expect-error - identity(5) is a number, not a string
    const s: string = identity(5);
    expect(s).toBe(5);
  });
});

describe("getFirst", () => {
  it("returns the first element", () => {
    expect(getFirst([1, 2, 3])).toBe(1);
    expect(getFirst(["a", "b"])).toBe("a");
  });
  it("returns undefined for an empty array", () => {
    expect(getFirst([])).toBeUndefined();
  });
  it("keeps the element type", () => {
    const first = getFirst([1, 2, 3]);
    // @ts-expect-error - first is number | undefined, not string
    const s: string = first;
    expect(s).toBe(1);
  });
});
