import { priceOf } from "./prices.js";

export function lineTotal(sku, qty) {
  return priceOf(sku) * qty;
}

export function cartTotal(lines) {
  return lines.reduce((sum, [sku, qty]) => sum + lineTotal(sku, qty), 0);
}
