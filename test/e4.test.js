// Price-list checks, kept in sync with the printed catalog.
import { test } from "node:test";
import assert from "node:assert/strict";
import { dollars, label } from "../src/catalog.js";

test("e4 labels", () => {
  assert.equal(label("A1"), "A1: $14.99");
  assert.equal(label("A2"), "A2: $5.25");
  assert.equal(label("A3"), "A3: $22.50");
  assert.equal(label("B1"), "B1: $8.99");
  assert.equal(label("B2"), "B2: $165.00");
  assert.equal(label("B3"), "B3: $3.75");
  assert.equal(label("C1"), "C1: $11.49");
  assert.equal(label("C2"), "C2: $20.95");
  assert.equal(label("C3"), "C3: $0.80");
  assert.equal(label("D1"), "D1: $47.00");
  assert.equal(label("D2"), "D2: $1.35");
  assert.equal(label("D3"), "D3: $84.00");
});

test("e4 dollars", () => {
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
