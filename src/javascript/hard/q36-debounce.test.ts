import { describe, it, expect } from "vitest";
import { debounce } from "./q36-debounce";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

describe("debounce", () => {
  it("calls once with the last arguments after rapid calls", async () => {
    const calls: number[] = [];
    const fn = debounce((n: number) => calls.push(n), 40);
    fn(1);
    fn(2);
    fn(3);
    expect(calls).toEqual([]);
    await sleep(90);
    expect(calls).toEqual([3]);
  });
  it("restarts the timer on every call", async () => {
    const calls: string[] = [];
    const fn = debounce((s: string) => calls.push(s), 60);
    fn("a");
    await sleep(35);
    fn("b");
    await sleep(35);
    expect(calls).toEqual([]);
    await sleep(60);
    expect(calls).toEqual(["b"]);
  });
  it("can fire again after a quiet period", async () => {
    const calls: number[] = [];
    const fn = debounce((n: number) => calls.push(n), 30);
    fn(1);
    await sleep(70);
    fn(2);
    await sleep(70);
    expect(calls).toEqual([1, 2]);
  });
});
