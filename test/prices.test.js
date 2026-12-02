import { test } from "node:test";
import assert from "node:assert/strict";
import { priceOf } from "../src/prices.js";

test("new price list", () => {
  assert.equal(priceOf("A1"), 1399);
  assert.equal(priceOf("B2"), 15900);
  assert.equal(priceOf("C3"), 75);
});

test("unknown skus throw", () => {
  assert.throws(() => priceOf("Z9"), /unknown sku/);
});
