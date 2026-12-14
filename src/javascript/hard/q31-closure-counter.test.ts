import { describe, it, expect } from "vitest";
import { createCounter } from "./q31-closure-counter";

describe("createCounter", () => {
  it("starts at 0 by default", () => {
    expect(createCounter().getCount()).toBe(0);
  });
  it("increments and decrements, returning the new value", () => {
    const c = createCounter();
    expect(c.increment()).toBe(1);
    expect(c.increment()).toBe(2);
    expect(c.decrement()).toBe(1);
    expect(c.getCount()).toBe(1);
  });
  it("supports an initial value", () => {
    expect(createCounter(10).increment()).toBe(11);
  });
  it("keeps separate counters independent", () => {
    const a = createCounter();
    const b = createCounter();
    a.increment();
    a.increment();
    b.increment();
    expect(a.getCount()).toBe(2);
    expect(b.getCount()).toBe(1);
  });
  it("does not expose count from outside", () => {
    const c = createCounter(5) as unknown as Record<string, unknown>;
    expect(c.count).toBeUndefined();
    expect(Object.keys(c).sort()).toEqual(["decrement", "getCount", "increment"]);
  });
});
