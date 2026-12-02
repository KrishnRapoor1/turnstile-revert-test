import { test } from "node:test";
import assert from "node:assert/strict";
import { cheapest, dearest, discounted, dollars, label, under } from "../src/catalog.js";

test("dollars", () => {
  assert.equal(dollars("A1"), "13.99");
  assert.equal(dollars("A2"), "4.95");
  assert.equal(dollars("A3"), "21.50");
  assert.equal(dollars("B1"), "8.49");
  assert.equal(dollars("B2"), "159.00");
  assert.equal(dollars("B3"), "3.50");
  assert.equal(dollars("C1"), "10.99");
  assert.equal(dollars("C2"), "19.95");
  assert.equal(dollars("C3"), "0.75");
  assert.equal(dollars("D1"), "45.00");
  assert.equal(dollars("D2"), "1.25");
  assert.equal(dollars("D3"), "79.00");
});

test("labels", () => {
  assert.equal(label("A1"), "A1: $13.99");
  assert.equal(label("C3"), "C3: $0.75");
});

test("cheapest and dearest", () => {
  assert.equal(cheapest(), "C3");
  assert.equal(dearest(), "B2");
});

test("under a price", () => {
  assert.deepEqual(under(400), ["B3", "C3", "D2"]);
});

test("discounts", () => {
  assert.equal(discounted("A3", 10), 1935);
  assert.equal(discounted("B2", 25), 11925);
});
