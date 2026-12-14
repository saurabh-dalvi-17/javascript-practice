import { describe, it, expect } from "vitest";
import { getProperty } from "./q58-get-property";

const user = { id: 1, name: "Ann", active: true };

describe("getProperty", () => {
  it("returns the value for a key", () => {
    expect(getProperty(user, "name")).toBe("Ann");
    expect(getProperty(user, "id")).toBe(1);
    expect(getProperty(user, "active")).toBe(true);
  });
  it("returns the precise property type", () => {
    const id: number = getProperty(user, "id");
    expect(id).toBe(1);
    // @ts-expect-error - id is a number, not a string
    const idAsString: string = getProperty(user, "id");
    expect(idAsString).toBe(1);
  });
  it("rejects keys that do not exist at compile time", () => {
    // @ts-expect-error - "age" is not a key of user
    const bad = () => getProperty(user, "age");
    expect(typeof bad).toBe("function");
  });
});
