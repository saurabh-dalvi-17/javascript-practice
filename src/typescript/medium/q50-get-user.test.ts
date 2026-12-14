import { describe, it, expect } from "vitest";
import { getUser, type FetchFn } from "./q50-get-user";

describe("getUser", () => {
  it("fetches /api/users/:id and returns the user", async () => {
    const urls: string[] = [];
    const fakeFetch: FetchFn = async (url) => {
      urls.push(url);
      return { ok: true, status: 200, json: async () => ({ id: 7, name: "Ann", email: "ann@example.com" }) };
    };
    const user = await getUser(7, fakeFetch);
    expect(user).toEqual({ id: 7, name: "Ann", email: "ann@example.com" });
    expect(urls).toEqual(["/api/users/7"]);
  });
  it("throws with the status code when the response is not ok", async () => {
    const fakeFetch: FetchFn = async () => ({ ok: false, status: 404, json: async () => ({}) });
    await expect(getUser(1, fakeFetch)).rejects.toThrow("404");
  });
  it("propagates network errors", async () => {
    const fakeFetch: FetchFn = async () => {
      throw new Error("network down");
    };
    await expect(getUser(1, fakeFetch)).rejects.toThrow("network down");
  });
});
