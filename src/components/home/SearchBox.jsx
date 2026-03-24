import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSearch } from '../../context/SearchContext';
import Counter from '../ui/Counter';
import '../../styles/searchbox.css';

const SearchBox = () => {
  const navigate = useNavigate();
  const { updateSearch } = useSearch();

  const [activeTab, setActiveTab] = useState('hotels');
  const [showGuestDropdown, setShowGuestDropdown] = useState(false);

  // Hotels state
  const [hotelDestination, setHotelDestination] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);

  // Flights state
  const [flightFrom, setFlightFrom] = useState('');
  const [flightTo, setFlightTo] = useState('');
  const [departDate, setDepartDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [flightPassengers, setFlightPassengers] = useState(1);
  const [tripType, setTripType] = useState('roundtrip');

  // Car state
  const [carLocation, setCarLocation] = useState('');
  const [carPickup, setCarPickup] = useState('');
  const [carDropoff, setCarDropoff] = useState('');

  const tabs = [
    { id: 'hotels', label: '🏨 Hotels' },
    { id: 'flights', label: '✈️ Flights' },
    { id: 'cars', label: '🚗 Rent a Car' },
  ];

  const handleHotelSearch = () => {
    if (!hotelDestination) return;
    updateSearch({
      destination: hotelDestination,
      checkIn,
      checkOut,
      adults,
      children,
      rooms,
    });
    navigate('/hotels');
  };

  const handleFlightSearch = () => {
    if (!flightFrom || !flightTo) return;
    updateSearch({
      from: flightFrom,
      to: flightTo,
      departDate,
      returnDate,
      passengers: flightPassengers,
      tripType,
    });
    navigate('/flights');
  };

  const handleCarSearch = () => {
    if (!carLocation) return;
    updateSearch({
      location: carLocation,
      pickupDate: carPickup,
      dropoffDate: carDropoff,
    });
    navigate('/rent-a-car');
  };

  const guestSummary = `${adults} Adult${adults > 1 ? 's' : ''}, ${children} Child${children !== 1 ? 'ren' : ''}, ${rooms} Room${rooms > 1 ? 's' : ''}`;

  return (
    <div className="searchbox">
      {/* Tabs */}
      <div className="searchbox__tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`searchbox__tab ${activeTab === tab.id ? 'searchbox__tab--active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Panel */}
      <div className="searchbox__panel">

        {/* ── HOTELS ── */}
        {activeTab === 'hotels' && (
          <div className="searchbox__form">
            {/* Destination */}
            <div className="searchbox__field searchbox__field--wide">
              <label className="searchbox__label">Destination</label>
              <div className="searchbox__input-wrap">
                <span className="searchbox__input-icon">📍</span>
                <input
                  type="text"
                  className="searchbox__input"
                  placeholder="Where are you going?"
                  value={hotelDestination}
                  onChange={(e) => setHotelDestination(e.target.value)}
                />
              </div>
            </div>

            {/* Check In */}
            <div className="searchbox__field">
              <label className="searchbox__label">Check In</label>
              <div className="searchbox__input-wrap">
                <span className="searchbox__input-icon">📅</span>
                <input
                  type="date"
                  className="searchbox__input"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                />
              </div>
            </div>

            {/* Check Out */}
            <div className="searchbox__field">
              <label className="searchbox__label">Check Out</label>
              <div className="searchbox__input-wrap">
                <span className="searchbox__input-icon">📅</span>
                <input
                  type="date"
                  className="searchbox__input"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                />
              </div>
            </div>

            {/* Guests */}
            <div className="searchbox__field searchbox__field--guests">
              <label className="searchbox__label">Guests & Rooms</label>
              <div
                className="searchbox__input-wrap searchbox__input-wrap--clickable"
                onClick={() => setShowGuestDropdown(!showGuestDropdown)}
              >
                <span className="searchbox__input-icon">👥</span>
                <span className="searchbox__input searchbox__input--display">
                  {guestSummary}
                </span>
                <span className="searchbox__chevron">
                  {showGuestDropdown ? '▲' : '▼'}
                </span>
              </div>

              {/* Guest Dropdown */}
              {showGuestDropdown && (
                <div className="searchbox__guest-dropdown">
                  <Counter
                    label="Adults"
                    subLabel="Ages 13 or above"
                    value={adults}
                    onChange={setAdults}
                    min={1}
                    max={10}
                  />
                  <Counter
                    label="Children"
                    subLabel="Ages 2 – 12"
                    value={children}
                    onChange={setChildren}
                    min={0}
                    max={10}
                  />
                  <Counter
                    label="Rooms"
                    value={rooms}
                    onChange={setRooms}
                    min={1}
                    max={10}
                  />
                  <button
                    type="button"
                    className="searchbox__guest-done"
                    onClick={() => setShowGuestDropdown(false)}
                  >
                    Done
                  </button>
                </div>
              )}
            </div>

            {/* Search Button */}
            <div className="searchbox__field searchbox__field--btn">
              <button
                type="button"
                className="searchbox__search-btn"
                onClick={handleHotelSearch}
              >
                Search
              </button>
            </div>
          </div>
        )}

        {/* ── FLIGHTS ── */}
        {activeTab === 'flights' && (
          <div className="searchbox__form">
            {/* Trip type */}
            <div className="searchbox__field searchbox__field--full">
              <div className="searchbox__trip-types">
                {['roundtrip', 'oneway', 'multicity'].map((type) => (
                  <label key={type} className="searchbox__radio-label">
                    <input
                      type="radio"
                      name="tripType"
                      value={type}
                      checked={tripType === type}
                      onChange={() => setTripType(type)}
                      className="searchbox__radio"
                    />
                    <span>
                      {type === 'roundtrip'
                        ? 'Round Trip'
                        : type === 'oneway'
                        ? 'One Way'
                        : 'Multi City'}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* From */}
            <div className="searchbox__field searchbox__field--wide">
              <label className="searchbox__label">From</label>
              <div className="searchbox__input-wrap">
                <span className="searchbox__input-icon">✈️</span>
                <input
                  type="text"
                  className="searchbox__input"
                  placeholder="Departure city or airport"
                  value={flightFrom}
                  onChange={(e) => setFlightFrom(e.target.value)}
                />
              </div>
            </div>

            {/* To */}
            <div className="searchbox__field searchbox__field--wide">
              <label className="searchbox__label">To</label>
              <div className="searchbox__input-wrap">
                <span className="searchbox__input-icon">🛬</span>
                <input
                  type="text"
                  className="searchbox__input"
                  placeholder="Arrival city or airport"
                  value={flightTo}
                  onChange={(e) => setFlightTo(e.target.value)}
                />
              </div>
            </div>

            {/* Depart */}
            <div className="searchbox__field">
              <label className="searchbox__label">Depart</label>
              <div className="searchbox__input-wrap">
                <span className="searchbox__input-icon">📅</span>
                <input
                  type="date"
                  className="searchbox__input"
                  value={departDate}
                  onChange={(e) => setDepartDate(e.target.value)}
                />
              </div>
            </div>

            {/* Return */}
            {tripType === 'roundtrip' && (
              <div className="searchbox__field">
                <label className="searchbox__label">Return</label>
                <div className="searchbox__input-wrap">
                  <span className="searchbox__input-icon">📅</span>
                  <input
                    type="date"
                    className="searchbox__input"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                  />
                </div>
              </div>
            )}

            {/* Passengers */}
            <div className="searchbox__field">
              <label className="searchbox__label">Passengers</label>
              <div className="searchbox__input-wrap">
                <span className="searchbox__input-icon">👤</span>
                <input
                  type="number"
                  className="searchbox__input"
                  min={1}
                  max={20}
                  value={flightPassengers}
                  onChange={(e) =>
                    setFlightPassengers(Number(e.target.value))
                  }
                />
              </div>
            </div>

            {/* Search Button */}
            <div className="searchbox__field searchbox__field--btn">
              <button
                type="button"
                className="searchbox__search-btn"
                onClick={handleFlightSearch}
              >
                Search
              </button>
            </div>
          </div>
        )}

        {/* ── RENT A CAR ── */}
        {activeTab === 'cars' && (
          <div className="searchbox__form">
            {/* Location */}
            <div className="searchbox__field searchbox__field--wide">
              <label className="searchbox__label">Pick-up Location</label>
              <div className="searchbox__input-wrap">
                <span className="searchbox__input-icon">📍</span>
                <input
                  type="text"
                  className="searchbox__input"
                  placeholder="City, airport or address"
                  value={carLocation}
                  onChange={(e) => setCarLocation(e.target.value)}
                />
              </div>
            </div>

            {/* Pick-up date */}
            <div className="searchbox__field">
              <label className="searchbox__label">Pick-up Date</label>
              <div className="searchbox__input-wrap">
                <span className="searchbox__input-icon">📅</span>
                <input
                  type="date"
                  className="searchbox__input"
                  value={carPickup}
                  onChange={(e) => setCarPickup(e.target.value)}
                />
              </div>
            </div>

            {/* Drop-off date */}
            <div className="searchbox__field">
              <label className="searchbox__label">Drop-off Date</label>
              <div className="searchbox__input-wrap">
                <span className="searchbox__input-icon">📅</span>
                <input
                  type="date"
                  className="searchbox__input"
                  value={carDropoff}
                  onChange={(e) => setCarDropoff(e.target.value)}
                />
              </div>
            </div>

            {/* Search Button */}
            <div className="searchbox__field searchbox__field--btn">
              <button
                type="button"
                className="searchbox__search-btn"
                onClick={handleCarSearch}
              >
                Search
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchBox;