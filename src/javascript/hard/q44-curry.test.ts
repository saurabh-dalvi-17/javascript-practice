import { describe, it, expect } from "vitest";
import { curry } from "./q44-curry";

const add3 = (a: number, b: number, c: number) => a + b + c;

describe("curry", () => {
  it("supports one argument at a time", () => {
    expect(curry(add3)(1)(2)(3)).toBe(6);
  });
  it("supports grouping arguments", () => {
    expect(curry(add3)(1, 2)(3)).toBe(6);
    expect(curry(add3)(1)(2, 3)).toBe(6);
  });
  it("supports all arguments at once", () => {
    expect(curry(add3)(1, 2, 3)).toBe(6);
  });
  it("works for functions with a different arity", () => {
    const multiply = (a: number, b: number) => a * b;
    expect(curry(multiply)(3)(4)).toBe(12);
  });
  it("lets a partially applied function be reused", () => {
    const addTen = curry(add3)(10);
    expect(addTen(1)(1)).toBe(12);
    expect(addTen(2)(2)).toBe(14);
  });
});
