/**
 * Q52 (Medium, typescript): Write a class BasePage with a Page property, and a LoginPage that extends it with a typed login(user: User) method.
 *
 * Run: npx vitest run src/typescript/medium/q52-page-objects.test.ts
 */
// A tiny stand-in for Playwright's Page so this can be tested with Vitest
export interface PageLike {
  goto(url: string): Promise<void>;
  fill(selector: string, value: string): Promise<void>;
  click(selector: string): Promise<void>;
}

export interface User {
  username: string;
  password: string;
}

// BasePage keeps the page (protected) and has `open(path)` which calls page.goto(path)
export class BasePage {}

// LoginPage extends BasePage.
// login(user): fill "#username", fill "#password", then click "#login" (in that order)
export class LoginPage {}
