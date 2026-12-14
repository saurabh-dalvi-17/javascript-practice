import { describe, it, expect } from "vitest";
import { getApiResponses } from "./q32-get-api-responses";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

describe("getApiResponses", () => {
  it("separates successes from failures, keeping input order", async () => {
    const fetcher = async (url: string) => {
      if (url.includes("bad")) throw new Error(`failed ${url}`);
      return { ok: url };
    };
    const result = await getApiResponses(["/a", "/bad1", "/b", "/bad2"], fetcher);
    expect(result.success).toEqual([
      { url: "/a", data: { ok: "/a" } },
      { url: "/b", data: { ok: "/b" } },
    ]);
    expect(result.failed).toEqual([
      { url: "/bad1", error: "failed /bad1" },
      { url: "/bad2", error: "failed /bad2" },
    ]);
  });
  it("fires every request concurrently", async () => {
    let inFlight = 0;
    let maxInFlight = 0;
    const fetcher = async (url: string) => {
      inFlight++;
      maxInFlight = Math.max(maxInFlight, inFlight);
      await sleep(20);
      inFlight--;
      return url;
    };
    await getApiResponses(["/1", "/2", "/3", "/4", "/5"], fetcher);
    expect(maxInFlight).toBe(5);
  });
  it("handles an empty list", async () => {
    await expect(getApiResponses([], async () => 1)).resolves.toEqual({ success: [], failed: [] });
  });
  it("never rejects even if every request fails", async () => {
    const result = await getApiResponses(["/x"], async () => {
      throw new Error("boom");
    });
    expect(result.success).toEqual([]);
    expect(result.failed).toEqual([{ url: "/x", error: "boom" }]);
  });
});
