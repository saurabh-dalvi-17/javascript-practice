import { describe, it, expect } from "vitest";
import { throttle } from "./q37-throttle";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

describe("throttle", () => {
  it("runs the first call immediately", () => {
    const calls: number[] = [];
    const fn = throttle((n: number) => calls.push(n), 50);
    fn(1);
    expect(calls).toEqual([1]);
  });
  it("ignores calls inside the limit window", () => {
    const calls: number[] = [];
    const fn = throttle((n: number) => calls.push(n), 50);
    fn(1);
    fn(2);
    fn(3);
    expect(calls).toEqual([1]);
  });
  it("allows another call after the limit has passed", async () => {
    const calls: number[] = [];
    const fn = throttle((n: number) => calls.push(n), 40);
    fn(1);
    fn(2);
    await sleep(60);
    fn(3);
    expect(calls).toEqual([1, 3]);
  });
});
