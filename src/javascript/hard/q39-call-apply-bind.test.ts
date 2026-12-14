import { describe, it, expect } from "vitest";
import { myCall, myApply, myBind } from "./q39-call-apply-bind";

function greet(this: { name: string }, greeting: string, punctuation: string) {
  return `${greeting}, ${this.name}${punctuation}`;
}
const person = { name: "Ann" };

describe("myCall", () => {
  it("calls fn with the given this and arguments", () => {
    expect(myCall(greet, person, "Hi", "!")).toBe("Hi, Ann!");
  });
  it("leaves the target object untouched afterwards", () => {
    myCall(greet, person, "Hi", "!");
    expect(Object.keys(person)).toEqual(["name"]);
  });
});

describe("myApply", () => {
  it("takes arguments as an array", () => {
    expect(myApply(greet, person, ["Hello", "?"])).toBe("Hello, Ann?");
  });
  it("works with no arguments array", () => {
    function whoAmI(this: { name: string }) {
      return this.name;
    }
    expect(myApply(whoAmI, person)).toBe("Ann");
  });
});

describe("myBind", () => {
  it("returns a function with this fixed", () => {
    const bound = myBind(greet, person, "Hey", ".");
    expect(bound()).toBe("Hey, Ann.");
  });
  it("supports partial application", () => {
    const bound = myBind(greet, person, "Yo");
    expect(bound("!!")).toBe("Yo, Ann!!");
  });
  it("is not affected by later changes to the original object reference", () => {
    const p = { name: "Bob" };
    const bound = myBind(greet, p, "Hi", "!");
    p.name = "Carl";
    expect(bound()).toBe("Hi, Carl!");
  });
});
