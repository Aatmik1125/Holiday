// ============================================
//  HOLIDAY TRIP — PRICE FORMATTING HELPERS
//  File: src/utils/formatPrice.js
//  Used by: Hotel cards, Car cards,
//           Deal cards, Flight cards
// ============================================

// ── Number → "₹1,499" ──
// Indian Rupee format — used for hotels, cars, deals
export const formatINR = (amount) => {
  if (amount === null || amount === undefined) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style:    'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

// ── Number → "$150" ──
// USD format — used for international flights
export const formatUSD = (amount) => {
  if (amount === null || amount === undefined) return '$0';
  return new Intl.NumberFormat('en-US', {
    style:    'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
};

// ── Show original + sale price with discount % ──
// Returns: { discountPercent: 40 }
export const calcDiscount = (original, sale) => {
  if (!original || !sale || original <= sale) return { discountPercent: 0 };
  const discountPercent = Math.round(((original - sale) / original) * 100);
  return { discountPercent };
};

// ── "Rs.1,499 / night" format string ──
export const pricePerNight = (amount) => `${formatINR(amount)} / night`;

// ── "Rs.1,499 / day" format string ──
export const pricePerDay = (amount) => `${formatINR(amount)} / day`;