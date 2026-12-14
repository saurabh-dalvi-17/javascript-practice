/**
 * Q29 (Hard, javascript): Predict the output of a for (var i...) loop with setTimeout, then fix it two ways (let and an IIFE closure).
 *
 * Run: npx vitest run src/javascript/hard/q29-var-loop-settimeout.test.ts
 */
// Each function schedules 3 setTimeout callbacks (i = 0, 1, 2) that each push "i" into an array,
// and resolves with that array once all 3 callbacks have run.

// The classic bug: loop with `var` and a plain callback. What do you get?
export function varLoopWithTimeout(): Promise<number[]> {
  throw new Error("Not implemented");
}

// Fix 1: use `let`
export function fixedWithLet(): Promise<number[]> {
  throw new Error("Not implemented");
}

// Fix 2: keep `var` but use an IIFE closure
export function fixedWithIife(): Promise<number[]> {
  throw new Error("Not implemented");
}
