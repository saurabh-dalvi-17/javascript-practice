import { describe, it, expect } from "vitest";
import { groupBy } from "./q61-group-by-generic";

describe("groupBy", () => {
  it("groups items by the key function", () => {
    const people = [
      { name: "Ann", dept: "QA" },
      { name: "Bob", dept: "Dev" },
      { name: "Cy", dept: "QA" },
    ];
    expect(groupBy(people, (p) => p.dept)).toEqual({
      QA: [
        { name: "Ann", dept: "QA" },
        { name: "Cy", dept: "QA" },
      ],
      Dev: [{ name: "Bob", dept: "Dev" }],
    });
  });
  it("works with primitives", () => {
    expect(groupBy([1, 2, 3, 4, 5], (n) => (n % 2 === 0 ? "even" : "odd"))).toEqual({
      odd: [1, 3, 5],
      even: [2, 4],
    });
  });
  it("returns an empty object for empty input", () => {
    expect(groupBy([], () => "x")).toEqual({});
  });
  it("keeps the item type in the result", () => {
    const grouped = groupBy([{ n: 1 }, { n: 2 }], (x) => (x.n > 1 ? "big" : "small"));
    const first: { n: number } = grouped.small[0];
    expect(first.n).toBe(1);
    // @ts-expect-error - items are { n: number }, not strings
    const wrong: string = grouped.big[0];
    expect(wrong).toBeDefined();
  });
});
