import { describe, it, expect } from "vitest";
import { describePerson, type Admin, type User } from "./q51-admin-extends-user";

describe("describePerson", () => {
  it("describes a regular user by name", () => {
    const user: User = { id: 1, name: "Ann" };
    expect(describePerson(user)).toBe("Ann");
  });
  it("describes an admin with their permissions", () => {
    const admin: Admin = { id: 2, name: "Bob", permissions: ["read", "write"] };
    expect(describePerson(admin)).toBe("Bob (admin: read, write)");
  });
  it("handles an admin with no permissions", () => {
    const admin: Admin = { id: 3, name: "Cy", permissions: [] };
    expect(describePerson(admin)).toBe("Cy (admin: )");
  });
});
