import { describe, it, expect } from "vitest";
import { myPromiseAll } from "./q38-my-promise-all";

const delay = <T>(value: T, ms: number) => new Promise<T>((r) => setTimeout(() => r(value), ms));

describe("myPromiseAll", () => {
  it("resolves with values in input order, not completion order", async () => {
    const result = await myPromiseAll([delay("slow", 40), delay("fast", 5), "plain"]);
    expect(result).toEqual(["slow", "fast", "plain"]);
  });
  it("resolves with an empty array for empty input", async () => {
    await expect(myPromiseAll([])).resolves.toEqual([]);
  });
  it("rejects as soon as one promise rejects", async () => {
    const start = Date.now();
    await expect(
      myPromiseAll([delay(1, 200), Promise.reject(new Error("bad")), delay(3, 200)]),
    ).rejects.toThrow("bad");
    expect(Date.now() - start).toBeLessThan(100);
  });
  it("runs inputs concurrently", async () => {
    const start = Date.now();
    await myPromiseAll([delay(1, 40), delay(2, 40), delay(3, 40)]);
    expect(Date.now() - start).toBeLessThan(100);
  });
  it("does not use Promise.all", async () => {
    const original = Promise.all;
    Promise.all = (() => {
      throw new Error("Promise.all is not allowed");
    }) as typeof Promise.all;
    let result: number[] | undefined;
    try {
      result = await myPromiseAll([1, Promise.resolve(2)]);
    } finally {
      Promise.all = original;
    }
    expect(result).toEqual([1, 2]);
  });
});
