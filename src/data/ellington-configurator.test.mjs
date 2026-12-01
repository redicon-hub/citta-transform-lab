import { test, expect } from "bun:test";
import { defaultEllingtonConfig as d, ellingtonTotal, normalizeEllington } from "./ellington-configurator.ts";

test("piazza e mezza base costs the shop price", () => {
  expect(ellingtonTotal({ ...d, size: "120" })).toBe(1843.42);
});
test("leather adds 50% of the size price", () => {
  expect(ellingtonTotal({ ...d, size: "120", fabric: "leather" })).toBe(Math.round(1843.42 * 1.5 * 100) / 100);
});
test("taac is dropped on 120 and removes slats on 160", () => {
  expect(normalizeEllington({ ...d, size: "120", mattress: "taac" }).mattress).toBe("deluxe");
  expect(normalizeEllington({ ...d, mattress: "taac", slats: true }).slats).toBe(false);
});
test("headboard priced by width, removed on armchair", () => {
  expect(ellingtonTotal({ ...d, size: "180", headboard: "quadrotti" })).toBe(Math.round((2562 + 683.2) * 100) / 100);
  expect(normalizeEllington({ ...d, size: "poltrona", headboard: "quadrotti" }).headboard).toBe("none");
});
test("feet need arms of at least 14 cm", () => {
  expect(normalizeEllington({ ...d, arm: "slim", feet: "chrome" }).feet).toBe("standard");
});
