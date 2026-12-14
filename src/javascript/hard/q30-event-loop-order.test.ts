import { describe, it, expect } from "vitest";
import { eventLoopOrder } from "./q30-event-loop-order";

describe("eventLoopOrder", () => {
  it("runs sync, then nextTick, then promise microtasks, then timers", async () => {
    await expect(eventLoopOrder()).resolves.toEqual(["sync", "nextTick", "promise", "timeout"]);
  });
});
