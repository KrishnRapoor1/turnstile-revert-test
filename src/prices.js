// Unit prices, in cents.
const TABLE = {
  A1: 1299,
  A2: 450,
  A3: 2000,
  B1: 799,
  B2: 15000,
  B3: 325,
  C1: 999,
  C2: 1850,
  C3: 60,
  D1: 4200,
  D2: 110,
  D3: 7300,
};

export function priceOf(sku) {
  if (!(sku in TABLE)) throw new Error(`unknown sku ${sku}`);
  return TABLE[sku];
}

export const skus = () => Object.keys(TABLE);
