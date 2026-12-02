import { test } from "node:test";
import assert from "node:assert/strict";
import { cheapest, dearest, discounted, dollars, label, under } from "../src/catalog.js";

test("dollars", () => {
  assert.equal(dollars("A1"), "12.99");
  assert.equal(dollars("A2"), "4.50");
  assert.equal(dollars("A3"), "20.00");
  assert.equal(dollars("B1"), "7.99");
  assert.equal(dollars("B2"), "150.00");
  assert.equal(dollars("B3"), "3.25");
  assert.equal(dollars("C1"), "9.99");
  assert.equal(dollars("C2"), "18.50");
  assert.equal(dollars("C3"), "0.60");
  assert.equal(dollars("D1"), "42.00");
  assert.equal(dollars("D2"), "1.10");
  assert.equal(dollars("D3"), "73.00");
});

test("labels", () => {
  assert.equal(label("A1"), "A1: $12.99");
  assert.equal(label("C3"), "C3: $0.60");
});

test("cheapest and dearest", () => {
  assert.equal(cheapest(), "C3");
  assert.equal(dearest(), "B2");
});

test("under a price", () => {
  assert.deepEqual(under(400), ["B3", "C3", "D2"]);
});

test("discounts", () => {
  assert.equal(discounted("A3", 10), 1800);
  assert.equal(discounted("B2", 25), 11250);
});
