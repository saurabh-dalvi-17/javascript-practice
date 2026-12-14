import { describe, it, expect, vi } from "vitest";
import { BasePage, LoginPage, type PageLike } from "./q52-page-objects";

function makePage() {
  const calls: string[] = [];
  const page: PageLike = {
    goto: vi.fn(async (url: string) => void calls.push(`goto:${url}`)),
    fill: vi.fn(async (sel: string, value: string) => void calls.push(`fill:${sel}=${value}`)),
    click: vi.fn(async (sel: string) => void calls.push(`click:${sel}`)),
  };
  return { page, calls };
}

describe("LoginPage", () => {
  it("is a BasePage", () => {
    const { page } = makePage();
    expect(new LoginPage(page)).toBeInstanceOf(BasePage);
  });
  it("opens a path through BasePage.open", async () => {
    const { page, calls } = makePage();
    await new LoginPage(page).open("/login");
    expect(calls).toEqual(["goto:/login"]);
  });
  it("fills username, password and clicks login in order", async () => {
    const { page, calls } = makePage();
    await new LoginPage(page).login({ username: "ann", password: "s3cret" });
    expect(calls).toEqual(["fill:#username=ann", "fill:#password=s3cret", "click:#login"]);
  });
  it("requires a user object at compile time", () => {
    const { page } = makePage();
    // @ts-expect-error - login needs a User
    const bad = () => new LoginPage(page).login("ann");
    expect(typeof bad).toBe("function");
  });
});
