import { test } from "node:test";
import assert from "node:assert/strict";
import { cheapest, dearest, discounted, dollars, label, under } from "../src/catalog.js";

test("dollars", () => {
  assert.equal(dollars("A1"), "14.99");
  assert.equal(dollars("A2"), "5.25");
  assert.equal(dollars("A3"), "22.50");
  assert.equal(dollars("B1"), "8.99");
  assert.equal(dollars("B2"), "165.00");
  assert.equal(dollars("B3"), "3.75");
  assert.equal(dollars("C1"), "11.49");
  assert.equal(dollars("C2"), "20.95");
  assert.equal(dollars("C3"), "0.80");
  assert.equal(dollars("D1"), "47.00");
  assert.equal(dollars("D2"), "1.35");
  assert.equal(dollars("D3"), "84.00");
});

test("labels", () => {
  assert.equal(label("A1"), "A1: $14.99");
  assert.equal(label("C3"), "C3: $0.80");
});

test("cheapest and dearest", () => {
  assert.equal(cheapest(), "C3");
  assert.equal(dearest(), "B2");
});

test("under a price", () => {
  assert.deepEqual(under(400), ["B3", "C3", "D2"]);
});

test("discounts", () => {
  assert.equal(discounted("A3", 10), 2025);
  assert.equal(discounted("B2", 25), 12375);
});
