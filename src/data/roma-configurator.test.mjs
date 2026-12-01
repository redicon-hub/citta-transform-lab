import { test, expect } from "bun:test";
import { defaultRomaConfig as d, romaTotal, normalizeRomaConfig } from "./roma-configurator.ts";

test("base single bed costs the list price", () => {
  expect(romaTotal({ ...d, size: "85" })).toBe(2560.78);
});
test("king size uses king sofa price", () => {
  expect(romaTotal({ ...d, size: "180", sofa: "fixed" })).toBe(Math.round((2560.78 + 1130.94 + 2208.2) * 100) / 100);
});
test("motor is dropped outside 140/160", () => {
  expect(normalizeRomaConfig({ ...d, size: "85", motor: true }).motor).toBe(false);
});
test("low cabinet removes sofa", () => {
  expect(romaTotal({ ...d, size: "85", height: "210", sofa: "fixed" })).toBe(2560.78);
});
