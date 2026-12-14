import { describe, it, expect } from "vitest";
import { fizzBuzz } from "./q08-fizzbuzz";

describe("fizzBuzz", () => {
  it("returns n items", () => {
    expect(fizzBuzz(20)).toHaveLength(20);
  });
  it("returns plain numbers as strings", () => {
    const result = fizzBuzz(4);
    expect(result[0]).toBe("1");
    expect(result[1]).toBe("2");
    expect(result[3]).toBe("4");
  });
  it("returns Fizz for multiples of 3", () => {
    expect(fizzBuzz(9)[2]).toBe("Fizz");
    expect(fizzBuzz(9)[8]).toBe("Fizz");
  });
  it("returns Buzz for multiples of 5", () => {
    expect(fizzBuzz(10)[4]).toBe("Buzz");
    expect(fizzBuzz(10)[9]).toBe("Buzz");
  });
  it("returns FizzBuzz for multiples of 15", () => {
    expect(fizzBuzz(15)[14]).toBe("FizzBuzz");
  });
  it("returns an empty array for 0", () => {
    expect(fizzBuzz(0)).toEqual([]);
  });
});
