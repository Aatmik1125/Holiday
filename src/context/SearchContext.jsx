// ============================================
//  HOLIDAY TRIP — SEARCH CONTEXT
//  File: src/context/SearchContext.jsx
//  Manages: search form state shared between
//           SearchBox (home) and results pages
//  Used by: SearchBox, HotelsPage,
//           FlightsPage, FlightResultsPage
// ============================================

import { createContext, useContext, useState } from 'react';

// ── 1. Create the context ──
const SearchContext = createContext(null);

// ── 2. Initial default state ──
const initialHotelSearch = {
  place:       '',
  checkIn:     '',
  checkOut:    '',
  rooms:       1,
  adults:      2,
  children:    0,
};

const initialFlightSearch = {
  from:        '',
  to:          '',
  departure:   '',
  returnDate:  '',
  passengers:  1,
  tripType:    'round',   // 'round' | 'one-way'
};

// ── 3. Provider Component ──
export function SearchProvider({ children }) {

  // Active tab on the search box: 'hotel' | 'flights' | 'flights-hotels'
  const [activeTab, setActiveTab] = useState('hotel');

  // Hotel search fields
  const [hotelSearch, setHotelSearch] = useState(initialHotelSearch);

  // Flight search fields
  const [flightSearch, setFlightSearch] = useState(initialFlightSearch);

  // Search results (populated after search is triggered)
  const [hotelResults,  setHotelResults]  = useState([]);
  const [flightResults, setFlightResults] = useState([]);

  // Loading & error state for results
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState('');

  // ── Update individual hotel search field ──
  // Usage: updateHotelSearch('place', 'Goa')
  const updateHotelSearch = (field, value) => {
    setHotelSearch((prev) => ({ ...prev, [field]: value }));
  };

  // ── Update individual flight search field ──
  const updateFlightSearch = (field, value) => {
    setFlightSearch((prev) => ({ ...prev, [field]: value }));
  };

  // ── Increment / Decrement counters (rooms, adults, children, passengers) ──
  const incrementGuest = (type) => {
    setHotelSearch((prev) => ({
      ...prev,
      [type]: Math.min(prev[type] + 1, type === 'rooms' ? 10 : 20),
    }));
  };

  const decrementGuest = (type) => {
    setHotelSearch((prev) => ({
      ...prev,
      [type]: Math.max(prev[type] - 1, type === 'children' ? 0 : 1),
    }));
  };

  // ── Reset search forms ──
  const resetHotelSearch  = () => setHotelSearch(initialHotelSearch);
  const resetFlightSearch = () => setFlightSearch(initialFlightSearch);

  // ── Trigger hotel search ──
  // In a real app this would call an API
  // For now it sets results from mock data imported in HotelsPage
  const searchHotels = async (allHotels) => {
    setIsSearching(true);
    setSearchError('');

    try {
      await new Promise((r) => setTimeout(r, 500)); // simulate delay

      const query = hotelSearch.place.toLowerCase().trim();

      const filtered = query
        ? allHotels.filter(
            (h) =>
              h.name.toLowerCase().includes(query) ||
              h.location.toLowerCase().includes(query)
          )
        : allHotels;

      setHotelResults(filtered);
    } catch {
      setSearchError('Something went wrong. Please try again.');
    } finally {
      setIsSearching(false);
    }
  };

  // ── Trigger flight search ──
  const searchFlights = async (allFlights) => {
    setIsSearching(true);
    setSearchError('');

    try {
      await new Promise((r) => setTimeout(r, 500));

      const from = flightSearch.from.toLowerCase().trim();
      const to   = flightSearch.to.toLowerCase().trim();

      const filtered = allFlights.filter(
        (f) =>
          (!from || f.from.toLowerCase().includes(from)) &&
          (!to   || f.to.toLowerCase().includes(to))
      );

      setFlightResults(filtered);
    } catch {
      setSearchError('Something went wrong. Please try again.');
    } finally {
      setIsSearching(false);
    }
  };

  // ── Everything exposed to the app ──
  const value = {
    // Tab
    activeTab,
    setActiveTab,

    // Hotel search
    hotelSearch,
    updateHotelSearch,
    incrementGuest,
    decrementGuest,
    resetHotelSearch,
    searchHotels,
    hotelResults,

    // Flight search
    flightSearch,
    updateFlightSearch,
    resetFlightSearch,
    searchFlights,
    flightResults,

    // Status
    isSearching,
    searchError,
  };

  return (
    <SearchContext.Provider value={value}>
      {children}
    </SearchContext.Provider>
  );
}

// ── 4. Custom hook ──
// Usage in any component:
//   const { hotelSearch, updateHotelSearch, searchHotels } = useSearch();
export function useSearch() {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearch must be used inside <SearchProvider>');
  }
  return context;
}

export default SearchContext;
