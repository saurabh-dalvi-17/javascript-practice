# TypeScript practice with Vitest

64 JavaScript and TypeScript coding questions. Every question has:

- a **blank file** to write your code in (`qNN-name.ts`), with the question in the header comment and the function signature already in place
- a **Vitest test file** (`qNN-name.test.ts`) that checks your answer

## Setup

```bash
npm install
```

## Run the tests

```bash
npm test                      # everything (most tests fail until you write the code)
npm run test:js               # only the JavaScript questions
npm run test:ts               # only the TypeScript questions
npx vitest run src/javascript/easy                       # one level
npx vitest run src/javascript/easy/q01-reverse-string    # one question
npm run test:watch            # re-run on save
```

Tests fail with `Not implemented` until you replace the `throw new Error("Not implemented")` line.

## Type checking

Many TypeScript questions use `// @ts-expect-error` lines in the tests to check that your types reject bad input.
Vitest does not check types, so run this as well:

```bash
npm run typecheck
```

A question is only finished when both `vitest` and `tsc` are green. An "Unused '@ts-expect-error' directive" error means your types are still too loose.

## Layout

| Folder | Questions |
| --- | --- |
| `src/javascript/easy` | 12 (Q01-Q12) |
| `src/javascript/medium` | 16 (Q13-Q28) |
| `src/javascript/hard` | 16 (Q29-Q44) |
| `src/typescript/easy` | 5 (Q45-Q49) |
| `src/typescript/medium` | 6 (Q50-Q55) |
| `src/typescript/hard` | 9 (Q56-Q64) |

## Notes

- Anything that would normally hit a network or a browser (API calls, Playwright pages) is passed in as a parameter, so the tests run with no network and no browser.
- Timing tests (debounce, throttle, retry, polling) use real timers with small delays and generous margins.
- Q62 is a stand-in for `base.extend` from Playwright. Once it passes, try the real thing in a Playwright project.
- Don't edit the `.test.ts` files. If a test looks wrong, that is worth a closer look at the question.
