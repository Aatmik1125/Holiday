// ============================================
//  HOLIDAY TRIP — HOTELS MOCK DATA
//  File: src/data/hotels.js
//  Used by: HomePage (featured), HotelsPage,
//           HotelDetailPage, SearchContext
//  Replace with real API call later
// ============================================

export const hotels = [
  // ── Featured Hotels (Homepage bottom row) ──
  {
    id:          'bali-resort',
    name:        'Bali Resort',
    location:    'Bali',
    country:     'Indonesia',
    rating:      4.8,
    reviews:     2340,
    pricePerNight: 8500,
    image:       '/images/hotels/bali-resort.jpg',
    tag:         'featured',
    description: 'A breathtaking resort nestled in the heart of Bali with stunning ocean views, private pools, and world-class spa facilities.',
    amenities:   ['Pool', 'Spa', 'WiFi', 'Restaurant', 'Beach Access'],
    category:    'Resort',
  },
  {
    id:          'jw-marriott',
    name:        'JW Marriott',
    location:    'Maldives',
    country:     'Maldives',
    rating:      4.8,
    reviews:     1890,
    pricePerNight: 22000,
    image:       '/images/hotels/jw-marriott.jpg',
    tag:         'featured',
    description: 'Luxury overwater bungalows surrounded by crystal-clear lagoons. Experience the ultimate Maldives escape.',
    amenities:   ['Overwater Villa', 'Diving', 'Spa', 'Fine Dining', 'Snorkeling'],
    category:    'Luxury',
  },
  {
    id:          'rock-hotel',
    name:        'Rock Hotel',
    location:    'Lakshadweep',
    country:     'India',
    rating:      4.8,
    reviews:     976,
    pricePerNight: 12000,
    image:       '/images/hotels/rock-hotel.jpg',
    tag:         'featured',
    description: 'Perched dramatically on rocky cliffs, this hotel offers panoramic sea views and a truly unique island experience.',
    amenities:   ['Sea View', 'Restaurant', 'WiFi', 'Bar', 'Water Sports'],
    category:    'Boutique',
  },
  {
    id:          'sozopol-hotel',
    name:        'Sozopol Hotel',
    location:    'Bulgaria',
    country:     'Bulgaria',
    rating:      4.8,
    reviews:     1240,
    pricePerNight: 6500,
    image:       '/images/hotels/sozopol-hotel.jpg',
    tag:         'featured',
    description: 'A charming European-style hotel in the ancient Black Sea town of Sozopol, blending history with modern comfort.',
    amenities:   ['City View', 'Restaurant', 'WiFi', 'Bar', 'Terrace'],
    category:    'Boutique',
  },

  // ── Hotels Page Grid ──
  {
    id:          'kerala-beach-resort',
    name:        'Kerala Beach Resort',
    location:    'Kerala, India',
    country:     'India',
    rating:      4.7,
    reviews:     3210,
    pricePerNight: 6500,
    image:       '/images/hotels/kerala-resort.jpg',
    tag:         'popular',
    description: 'Experience the serene backwaters and pristine beaches of Kerala in this beautiful resort surrounded by coconut palms.',
    amenities:   ['Beach', 'Ayurveda Spa', 'Pool', 'WiFi', 'Restaurant'],
    category:    'Resort',
  },
  {
    id:          'blue-lagoon-stay',
    name:        'Blue Lagoon Stay',
    location:    'Andaman & Nicobar',
    country:     'India',
    rating:      4.8,
    reviews:     1560,
    pricePerNight: 8200,
    image:       '/images/hotels/jw-marriott.jpg',
    tag:         'popular',
    description: 'Nestled in the emerald waters of Andaman, this resort offers direct beach access and spectacular coral reef diving.',
    amenities:   ['Diving', 'Beach', 'Pool', 'WiFi', 'Kayaking'],
    category:    'Resort',
  },
  {
    id:          'hilltop-paradise',
    name:        'Hilltop Paradise',
    location:    'Manali, Himachal Pradesh',
    country:     'India',
    rating:      4.6,
    reviews:     2100,
    pricePerNight: 5200,
    image:       '/images/hotels/alpine-lodge.jpg',
    tag:         'popular',
    description: 'A mountain retreat with breathtaking Himalayan views, cozy fireplaces, and adventure activities at your doorstep.',
    amenities:   ['Mountain View', 'Fireplace', 'Trekking', 'WiFi', 'Restaurant'],
    category:    'Mountain',
  },
  {
    id:          'city-light-hotel',
    name:        'City Light Hotel',
    location:    'Mumbai, Maharashtra',
    country:     'India',
    rating:      4.3,
    reviews:     4500,
    pricePerNight: 4000,
    image:       '/images/hotels/sozopol-hotel.jpg',
    tag:         'popular',
    description: 'In the heart of Mumbai, this contemporary hotel offers easy access to business districts, shopping, and entertainment.',
    amenities:   ['City View', 'Business Centre', 'Gym', 'WiFi', 'Restaurant'],
    category:    'Business',
  },
  {
    id:          'sunset-bay-resort',
    name:        'Sunset Bay Resort',
    location:    'Pondicherry, India',
    country:     'India',
    rating:      4.5,
    reviews:     1870,
    pricePerNight: 5800,
    image:       '/images/hotels/bali-resort.jpg',
    tag:         'popular',
    description: 'A French-colonial inspired resort on the Bay of Bengal with golden sunsets, yoga retreats, and gourmet cuisine.',
    amenities:   ['Beach', 'Yoga', 'French Cuisine', 'Pool', 'WiFi'],
    category:    'Resort',
  },
  {
    id:          'green-valley-retreat',
    name:        'Green Valley Retreat',
    location:    'Ooty, Tamil Nadu',
    country:     'India',
    rating:      4.4,
    reviews:     987,
    pricePerNight: 4700,
    image:       '/images/hotels/rock-hotel.jpg',
    tag:         'popular',
    description: 'Surrounded by rolling tea gardens in the Nilgiri hills, this retreat is perfect for nature lovers seeking peace.',
    amenities:   ['Garden', 'Trekking', 'Tea Tasting', 'WiFi', 'Restaurant'],
    category:    'Retreat',
  },

  // ── Hotels Page — Page 2 Hotels ──
  {
    id:          'ocean-view-resort',
    name:        'Ocean View Resort',
    location:    'Goa',
    country:     'India',
    rating:      4.5,
    reviews:     12000,
    pricePerNight: 7800,
    image:       '/images/hotels/ocean-view.jpg',
    tag:         'bestseller',
    description: 'Goa\'s premier beachfront resort with direct access to pristine sands, water sports, and vibrant nightlife nearby.',
    amenities:   ['Beach', 'Water Sports', 'Pool', 'Nightlife', 'Spa'],
    category:    'Resort',
  },
  {
    id:          'paris-city-hotel',
    name:        'Paris City Hotel',
    location:    'Paris',
    country:     'France',
    rating:      5.0,
    reviews:     980,
    pricePerNight: 18000,
    image:       '/images/hotels/paris-city.jpg',
    tag:         'bestseller',
    description: 'Steps from the Eiffel Tower, this iconic hotel combines Parisian elegance with modern luxury for an unforgettable stay.',
    amenities:   ['City View', 'Fine Dining', 'Concierge', 'Spa', 'WiFi'],
    category:    'Luxury',
  },
  {
    id:          'tropical-island-retreat',
    name:        'Tropical Island Retreat',
    location:    'Maldives',
    country:     'Maldives',
    rating:      4.7,
    reviews:     7843,
    pricePerNight: 25000,
    image:       '/images/hotels/tropical-island.jpg',
    tag:         'bestseller',
    description: 'Private island paradise with overwater villas, coral reef snorkeling, and all-inclusive luxury dining experiences.',
    amenities:   ['Private Beach', 'Snorkeling', 'All Inclusive', 'Spa', 'Boat Transfer'],
    category:    'Luxury',
  },
  {
    id:          'alpine-lodge',
    name:        'Alpine Lodge',
    location:    'Manali',
    country:     'India',
    rating:      4.6,
    reviews:     4590,
    pricePerNight: 5500,
    image:       '/images/hotels/alpine-lodge.jpg',
    tag:         'bestseller',
    description: 'A cozy alpine lodge with stunning snow-capped mountain views, perfect for skiing, trekking, and winter retreats.',
    amenities:   ['Skiing', 'Fireplace', 'Mountain View', 'WiFi', 'Hot Tub'],
    category:    'Mountain',
  },
];

// ── Helper: Get featured hotels (for homepage) ──
export const getFeaturedHotels = () =>
  hotels.filter((h) => h.tag === 'featured');

// ── Helper: Get hotels page grid ──
export const getPopularHotels = () =>
  hotels.filter((h) => h.tag === 'popular');

// ── Helper: Get bestseller hotels ──
export const getBestSellerHotels = () =>
  hotels.filter((h) => h.tag === 'bestseller');

// ── Helper: Get hotel by ID ──
export const getHotelById = (id) =>
  hotels.find((h) => h.id === id) || null;

// ── Helper: Search hotels by query ──
export const searchHotels = (query = '') => {
  const q = query.toLowerCase().trim();
  if (!q) return hotels;
  return hotels.filter(
    (h) =>
      h.name.toLowerCase().includes(q) ||
      h.location.toLowerCase().includes(q) ||
      h.country.toLowerCase().includes(q) ||
      h.category.toLowerCase().includes(q)
  );
};

export default hotels;