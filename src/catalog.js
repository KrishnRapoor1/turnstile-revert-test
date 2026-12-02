import { priceOf, skus } from "./prices.js";

export const dollars = (sku) => (priceOf(sku) / 100).toFixed(2);
export const label = (sku) => `${sku}: $${dollars(sku)}`;
export const cheapest = () => skus().reduce((a, b) => (priceOf(b) < priceOf(a) ? b : a));
export const dearest = () => skus().reduce((a, b) => (priceOf(b) > priceOf(a) ? b : a));
export const under = (cents) => skus().filter((s) => priceOf(s) < cents);
export const discounted = (sku, pct) => Math.round(priceOf(sku) * (1 - pct / 100));
