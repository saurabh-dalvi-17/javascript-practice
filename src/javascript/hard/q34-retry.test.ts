import { describe, it, expect } from "vitest";
import { retry } from "./q34-retry";

describe("retry", () => {
  it("returns immediately when the first call succeeds", async () => {
    let calls = 0;
    const result = await retry(async () => {
      calls++;
      return "ok";
    }, 3, 10);
    expect(result).toBe("ok");
    expect(calls).toBe(1);
  });
  it("retries until it succeeds", async () => {
    let calls = 0;
    const result = await retry(async () => {
      calls++;
      if (calls < 3) throw new Error("fail " + calls);
      return "done";
    }, 5, 5);
    expect(result).toBe("done");
    expect(calls).toBe(3);
  });
  it("rejects with the last error after all attempts", async () => {
    let calls = 0;
    await expect(
      retry(async () => {
        calls++;
        throw new Error("fail " + calls);
      }, 3, 5),
    ).rejects.toThrow("fail 3");
    expect(calls).toBe(3);
  });
  it("waits between attempts but not after the last one", async () => {
    const start = Date.now();
    await retry(async () => {
      throw new Error("x");
    }, 3, 50).catch(() => undefined);
    const elapsed = Date.now() - start;
    // 2 delays of 50ms = ~100ms. A third delay would push this to ~150ms.
    expect(elapsed).toBeGreaterThanOrEqual(95);
    expect(elapsed).toBeLessThan(140);
  });
});
