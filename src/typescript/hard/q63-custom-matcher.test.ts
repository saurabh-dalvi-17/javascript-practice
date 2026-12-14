import { describe, it, expect } from "vitest";
import { toBeInRange } from "./q63-custom-matcher";

expect.extend({ toBeInRange });

describe("toBeInRange", () => {
  it("passes for a value inside the range", () => {
    expect(5).toBeInRange(1, 10);
  });
  it("includes both ends of the range", () => {
    expect(1).toBeInRange(1, 10);
    expect(10).toBeInRange(1, 10);
  });
  it("fails for values outside the range", () => {
    expect(11).not.toBeInRange(1, 10);
    expect(0).not.toBeInRange(1, 10);
  });
  it("returns pass and a message function", () => {
    const ok = toBeInRange(5, 1, 10);
    const bad = toBeInRange(11, 1, 10);
    expect(ok.pass).toBe(true);
    expect(bad.pass).toBe(false);
    expect(typeof bad.message).toBe("function");
    expect(bad.message()).toContain("11");
  });
});
