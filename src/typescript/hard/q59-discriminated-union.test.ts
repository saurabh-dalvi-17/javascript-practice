import { describe, it, expect } from "vitest";
import { handleResult, type Result } from "./q59-discriminated-union";

describe("handleResult", () => {
  it("handles success", () => {
    const r: Result<number> = { kind: "success", value: 42 };
    expect(handleResult(r)).toBe("OK: 42");
  });
  it("handles failure", () => {
    const r: Result<number> = { kind: "failure", error: "boom" };
    expect(handleResult(r)).toBe("ERROR: boom");
  });
  it("works with other value types", () => {
    expect(handleResult({ kind: "success", value: "hello" } as Result<string>)).toBe("OK: hello");
  });
  it("rejects unknown kinds at compile time", () => {
    // @ts-expect-error - "pending" is not a valid kind
    const bad: Result<number> = { kind: "pending" };
    expect(bad).toBeDefined();
  });
  it("does not allow value on a failure at compile time", () => {
    // @ts-expect-error - a failure has no value
    const bad: Result<number> = { kind: "failure", error: "x", value: 1 };
    expect(bad).toBeDefined();
  });
});
