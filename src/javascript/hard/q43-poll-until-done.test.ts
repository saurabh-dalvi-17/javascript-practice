import { describe, it, expect } from "vitest";
import { pollUntilDone } from "./q43-poll-until-done";

describe("pollUntilDone", () => {
  it("resolves with DONE as soon as the status is DONE", async () => {
    const statuses = ["PENDING", "PENDING", "DONE"];
    let calls = 0;
    const result = await pollUntilDone(async () => statuses[calls++], { intervalMs: 5, timeoutMs: 500 });
    expect(result).toBe("DONE");
    expect(calls).toBe(3);
  });
  it("resolves immediately if the first check is DONE", async () => {
    let calls = 0;
    await pollUntilDone(async () => {
      calls++;
      return "DONE";
    }, { intervalMs: 50, timeoutMs: 500 });
    expect(calls).toBe(1);
  });
  it("rejects with a timeout error when it never completes", async () => {
    const start = Date.now();
    await expect(
      pollUntilDone(async () => "PENDING", { intervalMs: 10, timeoutMs: 100 }),
    ).rejects.toThrow(/timed out/i);
    const elapsed = Date.now() - start;
    expect(elapsed).toBeGreaterThanOrEqual(90);
    expect(elapsed).toBeLessThan(250);
  });
  it("polls repeatedly while waiting", async () => {
    let calls = 0;
    await pollUntilDone(async () => {
      calls++;
      return "PENDING";
    }, { intervalMs: 10, timeoutMs: 100 }).catch(() => undefined);
    expect(calls).toBeGreaterThanOrEqual(5);
  });
});
