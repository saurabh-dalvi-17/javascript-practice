import { describe, it, expect } from "vitest";
import { fetchAllPages } from "./q35-fetch-all-pages";

describe("fetchAllPages", () => {
  it("returns one flat array across all pages", async () => {
    const pages = [
      { data: [1, 2], hasNext: true },
      { data: [3, 4], hasNext: true },
      { data: [5], hasNext: false },
    ];
    const requested: number[] = [];
    const result = await fetchAllPages(async (page) => {
      requested.push(page);
      return pages[page - 1];
    });
    expect(result).toEqual([1, 2, 3, 4, 5]);
    expect(requested).toEqual([1, 2, 3]);
  });
  it("stops after a single page when hasNext is false", async () => {
    let calls = 0;
    const result = await fetchAllPages(async () => {
      calls++;
      return { data: ["a"], hasNext: false };
    });
    expect(result).toEqual(["a"]);
    expect(calls).toBe(1);
  });
  it("handles empty pages", async () => {
    await expect(fetchAllPages(async () => ({ data: [], hasNext: false }))).resolves.toEqual([]);
  });
  it("propagates errors", async () => {
    await expect(
      fetchAllPages(async () => {
        throw new Error("api down");
      }),
    ).rejects.toThrow("api down");
  });
});
