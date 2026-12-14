import { describe, it, expect } from "vitest";
import { runWithConcurrency } from "./q42-promise-pool";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

describe("runWithConcurrency", () => {
  it("returns results in task order", async () => {
    const tasks = [30, 5, 15, 1].map((ms, i) => async () => {
      await sleep(ms);
      return i;
    });
    await expect(runWithConcurrency(tasks, 2)).resolves.toEqual([0, 1, 2, 3]);
  });
  it("never exceeds the limit but uses all of it", async () => {
    let inFlight = 0;
    let maxInFlight = 0;
    const tasks = Array.from({ length: 8 }, (_, i) => async () => {
      inFlight++;
      maxInFlight = Math.max(maxInFlight, inFlight);
      await sleep(20);
      inFlight--;
      return i;
    });
    await runWithConcurrency(tasks, 3);
    expect(maxInFlight).toBe(3);
  });
  it("handles fewer tasks than the limit", async () => {
    await expect(runWithConcurrency([async () => "only"], 5)).resolves.toEqual(["only"]);
  });
  it("handles no tasks", async () => {
    await expect(runWithConcurrency([], 3)).resolves.toEqual([]);
  });
  it("rejects when a task rejects", async () => {
    const tasks = [
      async () => 1,
      async () => {
        throw new Error("task failed");
      },
      async () => 3,
    ];
    await expect(runWithConcurrency(tasks, 2)).rejects.toThrow("task failed");
  });
});
