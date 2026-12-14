import { describe, it, expect } from "vitest";
import { buildFixtures } from "./q62-typed-fixtures";

interface LoginPage {
  open(): string;
}
interface ApiClient {
  get(path: string): Promise<string>;
}
interface Fixtures {
  loginPage: LoginPage;
  apiClient: ApiClient;
}

describe("buildFixtures", () => {
  it("resolves sync and async factories", async () => {
    const fx = await buildFixtures<Fixtures>({
      loginPage: () => ({ open: () => "login opened" }),
      apiClient: async () => ({ get: async (p: string) => `GET ${p}` }),
    });
    expect(fx.loginPage.open()).toBe("login opened");
    await expect(fx.apiClient.get("/users")).resolves.toBe("GET /users");
  });
  it("calls each factory exactly once", async () => {
    let calls = 0;
    await buildFixtures<{ n: number }>({
      n: () => {
        calls++;
        return 1;
      },
    });
    expect(calls).toBe(1);
  });
  it("returns an empty object for no fixtures", async () => {
    await expect(buildFixtures<{}>({})).resolves.toEqual({});
  });
  it("requires every fixture at compile time", () => {
    // @ts-expect-error - apiClient is missing
    const bad = () => buildFixtures<Fixtures>({ loginPage: () => ({ open: () => "x" }) });
    expect(typeof bad).toBe("function");
  });
  it("checks each factory's return type", () => {
    // @ts-expect-error - n must be a number
    const bad = () => buildFixtures<{ n: number }>({ n: () => "not a number" });
    expect(typeof bad).toBe("function");
  });
});
