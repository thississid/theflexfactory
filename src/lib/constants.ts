/**
 * App-wide constants. Future-ready for shop, drops, cart, checkout.
 */

export const INSTAGRAM_HANDLE = "theflexfactory01";
export const INSTAGRAM_URL = `https://instagram.com/${INSTAGRAM_HANDLE}`;

/** Routes – add pages when ready */
export const ROUTES = {
  home: "/",
  shop: "/shop",
  drops: "/drops",
  products: "/products",
  cart: "/cart",
  checkout: "/checkout",
} as const;

/** Drop 001 launch date (for countdown if needed later) */
export const DROP_001_LAUNCH_DATE = new Date("2026-04-15T00:00:00Z");
