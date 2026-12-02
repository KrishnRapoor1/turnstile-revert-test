// Unit prices, in cents. Refreshed for the 2027 price list.
const TABLE = {
  A1: 1499,
  A2: 525,
  A3: 2250,
  B1: 899,
  B2: 16500,
  B3: 375,
  C1: 1149,
  C2: 2095,
  C3: 80,
  D1: 4700,
  D2: 135,
  D3: 8400,
};

export function priceOf(sku) {
  if (!(sku in TABLE)) throw new Error(`unknown sku ${sku}`);
  return TABLE[sku];
}

export const skus = () => Object.keys(TABLE);
