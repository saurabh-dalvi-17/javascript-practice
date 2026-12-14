import { describe, it, expect } from "vitest";
import { parse } from "./q60-function-overloads";

describe("parse", () => {
  it("parses a single string to a number", () => {
    expect(parse("42")).toBe(42);
    expect(parse("3.5")).toBe(3.5);
  });
  it("parses an array of strings to an array of numbers", () => {
    expect(parse(["1", "2", "3"])).toEqual([1, 2, 3]);
    expect(parse([])).toEqual([]);
  });
  it("returns the right type for each overload", () => {
    const n: number = parse("1");
    const arr: number[] = parse(["1"]);
    expect(n).toBe(1);
    expect(arr).toEqual([1]);
  });
  it("does not allow assigning the wrong result type", () => {
    // @ts-expect-error - parse(string) returns number, not number[]
    const bad: number[] = parse("1");
    expect(bad).toBe(1);
  });
  it("rejects other input types at compile time", () => {
    // @ts-expect-error - numbers are not accepted
    const bad = () => parse(5);
    expect(typeof bad).toBe("function");
  });
});
