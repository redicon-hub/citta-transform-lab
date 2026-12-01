import { test, expect } from "bun:test";
import { pageList } from "@/components/wall-bed-catalog";

test("with few pages every number is shown, no gaps", () => {
  expect(pageList(1, 3)).toEqual([1, 2, 3]);
  expect(pageList(2, 3)).toEqual([1, 2, 3]);
});

test("with many pages the first, the last and the neighbours of the current page are shown", () => {
  // 157 models at 20 per page = 8 pages
  expect(pageList(1, 8)).toEqual([1, 2, "gap", 8]);
  expect(pageList(4, 8)).toEqual([1, "gap", 3, 4, 5, "gap", 8]);
  expect(pageList(8, 8)).toEqual([1, "gap", 7, 8]);
});

test("the current page is never hidden behind a gap", () => {
  for (let pages = 1; pages <= 12; pages++) {
    for (let page = 1; page <= pages; page++) {
      const list = pageList(page, pages);
      expect(list).toContain(page);
      expect(list[0]).toBe(1);
      expect(list[list.length - 1]).toBe(pages);
    }
  }
});
