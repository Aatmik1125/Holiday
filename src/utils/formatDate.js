// ============================================
//  HOLIDAY TRIP — DATE FORMATTING HELPERS
//  File: src/utils/formatDate.js
//  Used by: Hotel cards, Flight cards,
//           Booking form, News cards
// ============================================

// ── "2026-12-20" → "20 Dec" ──
// Used in SearchBox check-in/check-out display
export const formatShortDate = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
};

// ── "2026-12-20" → "20 December 2026" ──
export const formatLongDate = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric',
  });
};

// ── "2026-03-24" → "March 2026" ──
// Used in News card dates
export const formatMonthYear = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
};

// ── "2026-06-10" → "June 10, 2026" ──
// Used in Flight result cards
export const formatFlightDate = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    month: 'long', day: 'numeric', year: 'numeric',
  });
};

// ── "10:45" → "10:45 AM" ──
export const formatTime = (timeStr) => {
  if (!timeStr) return '';
  const [h, m] = timeStr.split(':').map(Number);
  const period = h >= 12 ? 'PM' : 'AM';
  const hour   = h % 12 || 12;
  return `${hour}:${String(m).padStart(2, '0')} ${period}`;
};

// ── Today's date as "YYYY-MM-DD" ──
// Useful as default value for date inputs
export const todayISO = () => new Date().toISOString().split('T')[0];

// ── Tomorrow's date as "YYYY-MM-DD" ──
export const tomorrowISO = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
};

// ── Days between two date strings ──
export const daysBetween = (startStr, endStr) => {
  if (!startStr || !endStr) return 0;
  const diff = new Date(endStr) - new Date(startStr);
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
};