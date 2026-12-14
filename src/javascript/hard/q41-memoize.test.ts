import { describe, it, expect } from "vitest";
import { memoize, fibonacciMemo } from "./q41-memoize";

describe("memoize", () => {
  it("returns the same result as the original function", () => {
    const double = memoize((n: number) => n * 2);
    expect(double(4)).toBe(8);
  });
  it("only calls the original once per unique arguments", () => {
    let calls = 0;
    const add = memoize((a: number, b: number) => {
      calls++;
      return a + b;
    });
    expect(add(1, 2)).toBe(3);
    expect(add(1, 2)).toBe(3);
    expect(calls).toBe(1);
    expect(add(2, 1)).toBe(3);
    expect(calls).toBe(2);
  });
  it("caches falsy results too", () => {
    let calls = 0;
    const zero = memoize((_n: number) => {
      calls++;
      return 0;
    });
    zero(1);
    zero(1);
    expect(calls).toBe(1);
  });
});

describe("fibonacciMemo", () => {
  it("computes small values", () => {
    expect(fibonacciMemo(0)).toBe(0);
    expect(fibonacciMemo(1)).toBe(1);
    expect(fibonacciMemo(10)).toBe(55);
  });
  it("is fast for large n", () => {
    const start = Date.now();
    expect(fibonacciMemo(50)).toBe(12586269025);
    expect(Date.now() - start).toBeLessThan(100);
  });
});
