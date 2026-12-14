import { describe, it, expect } from "vitest";
import { totalByCustomer } from "./q24-order-total-per-customer";

describe("totalByCustomer", () => {
  it("sums the amounts per customer", () => {
    expect(
      totalByCustomer([
        { cust: "X", amt: 100 },
        { cust: "X", amt: 50 },
      ]),
    ).toEqual({ X: 150 });
  });
  it("keeps customers separate", () => {
    expect(
      totalByCustomer([
        { cust: "X", amt: 10 },
        { cust: "Y", amt: 20 },
        { cust: "X", amt: 5 },
      ]),
    ).toEqual({ X: 15, Y: 20 });
  });
  it("returns an empty object for no orders", () => {
    expect(totalByCustomer([])).toEqual({});
  });
});
