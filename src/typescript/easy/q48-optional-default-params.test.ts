import { describe, it, expect } from "vitest";
import { greet } from "./q48-optional-default-params";

describe("greet", () => {
  it("uses the default greeting", () => {
    expect(greet("Ann")).toBe("Hello, Ann");
  });
  it("accepts a custom greeting", () => {
    expect(greet("Ann", "Hi")).toBe("Hi, Ann");
  });
  it("accepts an optional title", () => {
    expect(greet("Ann", "Hi", "Dr.")).toBe("Hi, Dr. Ann");
  });
  it("uses the default greeting together with a title", () => {
    expect(greet("Ann", undefined, "Dr.")).toBe("Hello, Dr. Ann");
  });
  it("requires a name at compile time", () => {
    // @ts-expect-error - name is required
    const bad = () => greet();
    expect(typeof bad).toBe("function");
  });
});
