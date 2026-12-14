import { describe, it, expect } from "vitest";
import { wrapResponse, type ApiResponse, type Employee, type User } from "./q57-api-response-generic";

describe("wrapResponse", () => {
  it("wraps a user", () => {
    const user: User = { id: 1, name: "Ann" };
    const res: ApiResponse<User> = wrapResponse(user);
    expect(res).toEqual({ status: 200, data: { id: 1, name: "Ann" } });
  });
  it("wraps an employee", () => {
    const emp: Employee = { id: 2, name: "Bob", department: "QA" };
    const res: ApiResponse<Employee> = wrapResponse(emp);
    expect(res.data.department).toBe("QA");
    expect(res.status).toBe(200);
  });
  it("wraps arrays and primitives", () => {
    expect(wrapResponse([1, 2]).data).toEqual([1, 2]);
    expect(wrapResponse("ok").data).toBe("ok");
  });
  it("types data using the generic", () => {
    // @ts-expect-error - id must be a number for ApiResponse<User>
    const bad: ApiResponse<User> = { status: 200, data: { id: "100", name: "x" } };
    expect(bad.status).toBe(200);
  });
});
