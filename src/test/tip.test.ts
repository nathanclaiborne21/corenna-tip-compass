import { describe, expect, it } from "vitest";
import { calculateTip } from "../lib/tip";

describe("calculateTip", () => {
  it("computes tip and per-person total", () => {
    const r = calculateTip(100, 20, 4);
    expect(r.tip).toBe(20);
    expect(r.totalPerPerson).toBe(30);
  });
  it("treats fewer than one person as one", () => {
    expect(calculateTip(50, 10, 0).totalPerPerson).toBe(55);
  });
});
