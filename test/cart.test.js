import { test } from "node:test";
import assert from "node:assert/strict";
import { cartTotal, lineTotal } from "../src/cart.js";

test("line total multiplies by quantity", () => {
  assert.equal(lineTotal("A1", 3), 3897);
});

test("cart total sums lines", () => {
  assert.equal(cartTotal([["A1", 1], ["B3", 2]]), 1949);
});
