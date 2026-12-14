/**
 * Q54 (Medium, typescript): Convert a type with an index signature into a Record<string, number>.
 *
 * Run: npx vitest run src/typescript/medium/q54-record-type.test.ts
 */
// Replace the index signature with Record<string, number>
export type Scores = { [name: string]: any };

export function sumScores(scores: Scores): number {
  throw new Error("Not implemented");
}

// Name of the highest scorer, or undefined when there are no scores
export function highestScorer(scores: Scores): string | undefined {
  throw new Error("Not implemented");
}
