import { test } from "node:test";
import assert from "node:assert/strict";
import { libraryProductUrls, librarySelection } from "./wall-bed-library.ts";

test("library selection resolves every reviewed photo without duplicates", () => {
  assert.equal(librarySelection.products.length, 37);
  assert.equal(new Set(libraryProductUrls).size, 37);
  assert.deepEqual(librarySelection.products.map((product) => product.url), libraryProductUrls);
  assert.ok(librarySelection.products.every((product) => Boolean(product.image)));
});

test("library selection includes Nobu with library and excludes the plain Nobu wardrobe", () => {
  assert.ok(librarySelection.products.some((product) => product.url.endsWith("/letto-a-scomparsa-con-libreria-nobu-clever-composizione-im22-04/")));
  assert.ok(!librarySelection.products.some((product) => product.url.endsWith("/armadio-con-letto-a-scomparsa-nobu-clever-composizione-im22-03/")));
});