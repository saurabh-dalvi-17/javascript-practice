import { describe, it, expect } from "vitest";
import { processInBatches } from "./q33-process-in-batches";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

describe("processInBatches", () => {
  it("returns only fulfilled values, in order", async () => {
    const ids = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const result = await processInBatches(ids, 3, async (id) => {
      if (id === 4 || id === 7) throw new Error("nope");
      return id * 10;
    });
    expect(result).toEqual([10, 20, 30, 50, 60, 80, 90, 100]);
  });
  it("never runs more than batchSize workers at once, but does fill each batch", async () => {
    let inFlight = 0;
    let maxInFlight = 0;
    await processInBatches([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 3, async (id) => {
      inFlight++;
      maxInFlight = Math.max(maxInFlight, inFlight);
      await sleep(15);
      inFlight--;
      return id;
    });
    expect(maxInFlight).toBe(3);
  });
  it("calls the worker once per id", async () => {
    let calls = 0;
    await processInBatches([1, 2, 3, 4], 3, async (id) => {
      calls++;
      return id;
    });
    expect(calls).toBe(4);
  });
  it("handles an empty list", async () => {
    await expect(processInBatches([], 3, async (id) => id)).resolves.toEqual([]);
  });
});
