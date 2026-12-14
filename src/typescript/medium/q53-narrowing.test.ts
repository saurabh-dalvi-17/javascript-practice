import { describe, it, expect } from "vitest";
import { describeValue } from "./q53-narrowing";

describe("describeValue", () => {
  it("handles strings", () => {
    expect(describeValue("hello")).toBe("string:HELLO");
  });
  it("handles numbers", () => {
    expect(describeValue(3.5)).toBe("number:3.50");
    expect(describeValue(0)).toBe("number:0.00");
  });
  it("handles null", () => {
    expect(describeValue(null)).toBe("null");
  });
  it("handles empty strings without treating them as null", () => {
    expect(describeValue("")).toBe("string:");
  });
  it("rejects other types at compile time", () => {
    // @ts-expect-error - booleans are not allowed
    const bad = () => describeValue(true);
    expect(typeof bad).toBe("function");
  });
});
