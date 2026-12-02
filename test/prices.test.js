import { test } from "node:test";
import assert from "node:assert/strict";
import { priceOf } from "../src/prices.js";

test("new price list", () => {
  assert.equal(priceOf("A1"), 1499);
  assert.equal(priceOf("B2"), 16500);
  assert.equal(priceOf("C3"), 80);
});

test("unknown skus throw", () => {
  assert.throws(() => priceOf("Z9"), /unknown sku/);
});
