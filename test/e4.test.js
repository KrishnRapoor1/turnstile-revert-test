// Price-list checks, kept in sync with the printed catalog.
import { test } from "node:test";
import assert from "node:assert/strict";
import { dollars, label } from "../src/catalog.js";

test("e4 labels", () => {
  assert.equal(label("A1"), "A1: $13.99");
  assert.equal(label("A2"), "A2: $4.95");
  assert.equal(label("A3"), "A3: $21.50");
  assert.equal(label("B1"), "B1: $8.49");
  assert.equal(label("B2"), "B2: $159.00");
  assert.equal(label("B3"), "B3: $3.50");
  assert.equal(label("C1"), "C1: $10.99");
  assert.equal(label("C2"), "C2: $19.95");
  assert.equal(label("C3"), "C3: $0.75");
  assert.equal(label("D1"), "D1: $45.00");
  assert.equal(label("D2"), "D2: $1.25");
  assert.equal(label("D3"), "D3: $79.00");
});

test("e4 dollars", () => {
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
