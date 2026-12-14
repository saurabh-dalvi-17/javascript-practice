import { describe, it, expect } from "vitest";
import { config } from "./q49-readonly-config";

describe("config", () => {
  it("has a base URL and a retry count", () => {
    expect(config.baseUrl).toBe("https://example.com");
    expect(config.retries).toBe(3);
  });
  it("cannot be reassigned at compile time", () => {
    const tryToChange = () => {
      // @ts-expect-error - baseUrl is readonly
      config.baseUrl = "https://evil.example.com";
      // @ts-expect-error - retries is readonly
      config.retries = 10;
    };
    expect(typeof tryToChange).toBe("function");
  });
});
