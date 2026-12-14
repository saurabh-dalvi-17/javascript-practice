import { describe, it, expect } from "vitest";
import { deepFreeze, type DeepReadonly } from "./q64-deep-readonly";

describe("deepFreeze", () => {
  it("freezes nested objects and arrays", () => {
    const frozen = deepFreeze({ a: { b: [1, { c: 2 }] }, d: "x" });
    expect(Object.isFrozen(frozen)).toBe(true);
    expect(Object.isFrozen(frozen.a)).toBe(true);
    expect(Object.isFrozen(frozen.a.b)).toBe(true);
    expect(Object.isFrozen(frozen.a.b[1])).toBe(true);
  });
  it("returns the same values", () => {
    expect(deepFreeze({ x: [1, 2] })).toEqual({ x: [1, 2] });
  });
  it("ignores or rejects attempts to change nested values", () => {
    const frozen = deepFreeze({ a: { n: 1 } }) as { a: { n: number } };
    try {
      frozen.a.n = 2; // throws in strict mode, silently ignored otherwise
    } catch {
      // expected in strict mode
    }
    expect(frozen.a.n).toBe(1);
  });
  it("handles primitives", () => {
    expect(deepFreeze(5)).toBe(5);
  });
});

describe("DeepReadonly type", () => {
  it("blocks nested assignments at compile time", () => {
    const cfg: DeepReadonly<{ a: { b: number[] }; name: string }> = { a: { b: [1] }, name: "x" };
    const tryToChange = () => {
      // @ts-expect-error - name is readonly
      cfg.name = "y";
      // @ts-expect-error - nested property is readonly
      cfg.a.b = [];
      // @ts-expect-error - nested arrays are readonly too
      cfg.a.b.push(2);
    };
    expect(typeof tryToChange).toBe("function");
  });
});
