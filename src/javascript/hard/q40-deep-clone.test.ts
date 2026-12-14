import { describe, it, expect } from "vitest";
import { deepClone } from "./q40-deep-clone";

describe("deepClone", () => {
  it("returns primitives unchanged", () => {
    expect(deepClone(5)).toBe(5);
    expect(deepClone("a")).toBe("a");
    expect(deepClone(null)).toBeNull();
  });
  it("clones nested objects and arrays", () => {
    const original = { a: 1, b: { c: [1, 2, { d: 3 }] } };
    const copy = deepClone(original);
    expect(copy).toEqual(original);
    expect(copy).not.toBe(original);
    expect(copy.b).not.toBe(original.b);
    expect(copy.b.c).not.toBe(original.b.c);
    expect(copy.b.c[2]).not.toBe(original.b.c[2]);
  });
  it("does not affect the original when the clone changes", () => {
    const original = { list: [1, 2, 3], nested: { x: 1 } };
    const copy = deepClone(original);
    copy.list.push(4);
    copy.nested.x = 99;
    expect(original).toEqual({ list: [1, 2, 3], nested: { x: 1 } });
  });
  it("clones arrays at the top level", () => {
    const original = [[1], [2]];
    const copy = deepClone(original);
    copy[0].push(5);
    expect(original[0]).toEqual([1]);
  });
  it("keeps null and undefined values inside objects", () => {
    expect(deepClone({ a: null, b: undefined })).toEqual({ a: null, b: undefined });
  });
  it("does not use structuredClone or JSON round trips", () => {
    const sc = globalThis.structuredClone;
    const stringify = JSON.stringify;
    globalThis.structuredClone = (() => {
      throw new Error("structuredClone is not allowed");
    }) as typeof structuredClone;
    JSON.stringify = (() => {
      throw new Error("JSON.stringify is not allowed");
    }) as typeof JSON.stringify;
    let result: { a: Array<number | { b: number }> } | undefined;
    try {
      result = deepClone({ a: [1, { b: 2 }] });
    } finally {
      globalThis.structuredClone = sc;
      JSON.stringify = stringify;
    }
    expect(result).toEqual({ a: [1, { b: 2 }] });
  });
});
