// Unit prices, in cents. Refreshed for the new price list.
const TABLE = {
  A1: 1399,
  A2: 495,
  A3: 2150,
  B1: 849,
  B2: 15900,
  B3: 350,
  C1: 1099,
  C2: 1995,
  C3: 75,
  D1: 4500,
  D2: 125,
  D3: 7900,
};

export function priceOf(sku) {
  if (!(sku in TABLE)) throw new Error(`unknown sku ${sku}`);
  return TABLE[sku];
}

export const skus = () => Object.keys(TABLE);
