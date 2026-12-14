import { describe, it, expect } from "vitest";
import { isPrime } from "./q11-is-prime";

describe("isPrime", () => {
  it("returns true for small primes", () => {
    for (const p of [2, 3, 5, 7, 11, 13, 17, 97]) expect(isPrime(p)).toBe(true);
  });
  it("returns false for composites", () => {
    for (const c of [4, 6, 9, 15, 25, 100]) expect(isPrime(c)).toBe(false);
  });
  it("returns false for 0, 1 and negatives", () => {
    for (const n of [0, 1, -7]) expect(isPrime(n)).toBe(false);
  });
});
