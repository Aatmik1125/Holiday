// ============================================
//  HOLIDAY TRIP — APP-WIDE CONSTANTS
//  File: src/utils/constants.js
//  Define once, import anywhere.
//  Never hardcode these values in components.
// ============================================

// ── App Info ──
export const APP_NAME        = 'Holiday';
export const APP_TAGLINE     = 'Your best Trip';
export const APP_DESCRIPTION = 'We help people get Hotels with best price and comfort!!';

// ── Contact Info (shown in Navbar, Contact page, Footer) ──
export const SUPPORT_PHONE   = '7777777777';
export const SUPPORT_EMAIL   = 'Holiday@gmail.com';
export const SUPPORT_HOURS   = '24x7 For your help';

// ── Social Links ──
export const SOCIAL_LINKS = {
  instagram: 'https://instagram.com',
  facebook:  'https://facebook.com',
  twitter:   'https://twitter.com',
  email:     `mailto:${SUPPORT_EMAIL}`,
};

// ── Route Paths ──
// Use these instead of hardcoding '/hotels' strings in components
// If a route changes, update it here once — fixes everywhere
export const ROUTES = {
  HOME:           '/',
  HOTELS:         '/hotels',
  HOTEL_DETAIL:   '/hotels/:id',       // use with hotel.id
  FLIGHTS:        '/flights',
  FLIGHT_RESULTS: '/flights/results',
  AIR_TICKETS:    '/air-tickets',
  RENT_A_CAR:     '/rent-a-car',
  HOT_DEALS:      '/hot-deals',
  BEST_SELLER:    '/best-seller',
  BOOKING:        '/booking',
  ABOUT:          '/about',
  NEWS:           '/news',
  CONTACT:        '/contact',
  LOGIN:          '/login',
  SIGNUP:         '/signup',
};

// ── Navigation Menu Items ──
// Used in NavMenu.jsx to render the teal nav bar
export const NAV_LINKS = [
  { label: 'Home',        path: ROUTES.HOME },
  { label: 'Hotel',       path: ROUTES.HOTELS },
  { label: 'Flights',     path: ROUTES.FLIGHTS },
  { label: 'BestSeller',  path: ROUTES.BEST_SELLER },
  { label: 'HotDeals',    path: ROUTES.HOT_DEALS },
  { label: 'AirTickets',  path: ROUTES.AIR_TICKETS },
  { label: 'Rent A Car',  path: ROUTES.RENT_A_CAR },
  { label: 'About Us',    path: ROUTES.ABOUT },
  { label: 'News',        path: ROUTES.NEWS },
  { label: 'Contacts',    path: ROUTES.CONTACT },
];

// ── Search Tab Options ──
// Used in SearchBox.jsx tabs
export const SEARCH_TABS = [
  { id: 'hotel',          label: 'Hotel' },
  { id: 'flights',        label: 'Flights' },
  { id: 'flights-hotels', label: 'Flights & Hotels' },
];

// ── Guest Counter Limits ──
export const GUEST_LIMITS = {
  rooms:    { min: 1,  max: 10 },
  adults:   { min: 1,  max: 20 },
  children: { min: 0,  max: 10 },
  passengers: { min: 1, max: 9 },
};

// ── Rating Display ──
export const MAX_RATING = 5;

// ── Popular Flight Routes ──
// Used in FlightsPage.jsx
export const POPULAR_ROUTES = [
  {
    id: 1,
    from:  'Mumbai',
    image: '/images/hotels/bali-resort.jpg',
    destinations: ['Goa', 'Delhi', 'Bangalore', 'Ahmedabad'],
  },
  {
    id: 2,
    from:  'Kolkata',
    image: '/images/hotels/rock-hotel.jpg',
    destinations: ['Mumbai', 'Delhi', 'Bangalore'],
  },
  {
    id: 3,
    from:  'Hyderabad',
    image: '/images/hotels/kerala-resort.jpg',
    destinations: ['Mumbai', 'Goa', 'Bangalore', 'Delhi'],
  },
  {
    id: 4,
    from:  'Goa',
    image: '/images/hotels/ocean-view.jpg',
    destinations: ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad'],
  },
];

// ── Domestic Airlines ──
// Used in FlightsPage.jsx airline logos strip
export const DOMESTIC_AIRLINES = [
  { id: 1, name: 'IndiGO',      logo: '/images/airlines/indigo.png',   color: '#1B0084' },
  { id: 2, name: 'Air India',   logo: '/images/airlines/air-india.png', color: '#E31837' },
  { id: 3, name: 'Akasa Air',   logo: '/images/airlines/akasa.png',    color: '#FF6B00' },
  { id: 4, name: 'Alliance Air', logo: '/images/airlines/alliance.png', color: '#C8102E' },
  { id: 5, name: 'SpiceJet',    logo: '/images/airlines/spicejet.png', color: '#E31837' },
];

// ── Trending Topics (News page sidebar) ──
export const TRENDING_TOPICS = [
  'Best Summer Destinations',
  'Budget Travel Tips',
  'Visa Updates',
];

// ── Hot Deals Banner Text ──
export const HOT_DEALS_BANNER_TEXT = 'HOT DEALS 🔥  Upto 50% off on your next trip';

// ── Number of items per grid page ──
export const ITEMS_PER_PAGE = 6;

// ── Local Storage Keys ──
export const STORAGE_KEYS = {
  USER:          'holiday_user',
  SEARCH_PREFS:  'holiday_search_prefs',
  RECENT_HOTELS: 'holiday_recent_hotels',
};

// ── HTTP Status Codes (for future API use) ──
export const HTTP = {
  OK:           200,
  CREATED:      201,
  BAD_REQUEST:  400,
  UNAUTHORIZED: 401,
  NOT_FOUND:    404,
  SERVER_ERROR: 500,
};