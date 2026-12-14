import { describe, it, expect } from "vitest";
import { Environment, getBaseUrl } from "./q47-environment-enum";

describe("Environment enum", () => {
  it("has QA, SIT and UAT string members", () => {
    expect(Object.values(Environment).sort()).toEqual(["QA", "SIT", "UAT"]);
  });
});

describe("getBaseUrl", () => {
  it("returns an https URL containing the environment name", () => {
    for (const env of Object.values(Environment)) {
      const url = getBaseUrl(env);
      expect(url.startsWith("https://")).toBe(true);
      expect(url.toLowerCase()).toContain(String(env).toLowerCase());
    }
  });
  it("returns a different URL for each environment", () => {
    const urls = Object.values(Environment).map((e) => getBaseUrl(e));
    expect(new Set(urls).size).toBe(3);
  });
  it("rejects raw strings at compile time", () => {
    // @ts-expect-error - only Environment members are allowed
    const bad = () => getBaseUrl("QA");
    expect(typeof bad).toBe("function");
  });
});
