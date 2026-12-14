import { describe, it, expect } from "vitest";
import { varLoopWithTimeout, fixedWithLet, fixedWithIife } from "./q29-var-loop-settimeout";

describe("var loop with setTimeout", () => {
  it("var version logs the final value of i three times", async () => {
    await expect(varLoopWithTimeout()).resolves.toEqual([3, 3, 3]);
  });
  it("let version logs 0, 1, 2", async () => {
    await expect(fixedWithLet()).resolves.toEqual([0, 1, 2]);
  });
  it("IIFE version logs 0, 1, 2", async () => {
    await expect(fixedWithIife()).resolves.toEqual([0, 1, 2]);
  });
});
