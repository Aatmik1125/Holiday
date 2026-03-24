// ============================================
//  HOLIDAY TRIP — NAVBAR COMPONENT
//  File: src/components/layout/Navbar.jsx
//  Layout: Logo | Support | SearchBar | Login/Signup
//  Fixed to top, full width, white background
//  Uses: AuthContext for login state
// ============================================

import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate }           from 'react-router-dom';
import { useAuth }                     from '../../context/AuthContext.jsx';
import { ROUTES, SUPPORT_PHONE }       from '../../utils/constants.js';

export default function Navbar() {
  const { isLoggedIn, user, logout } = useAuth();
  const navigate                     = useNavigate();

  const [searchQuery,    setSearchQuery]    = useState('');
  const [showDropdown,   setShowDropdown]   = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`${ROUTES.HOTELS}?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logout();
    setShowDropdown(false);
    navigate(ROUTES.HOME);
  };

  return (
    <header className="navbar">
      <div className="navbar__inner">

        {/* ── Logo ── */}
        <Link to={ROUTES.HOME} className="navbar__logo">
          <img src="/images/logo.png" alt="Holiday" className="navbar__logo-img" />
        </Link>

        {/* ── Support (center-left) ── */}
        <div className="navbar__support">
          <img
            src="/images/support-avatar.png"
            alt="Support"
            className="navbar__support-avatar"
          />
          <div className="navbar__support-text">
            <span className="navbar__support-label">Support</span>
            <a href={`tel:${SUPPORT_PHONE}`} className="navbar__support-phone">
              {SUPPORT_PHONE}
            </a>
          </div>
        </div>

        {/* ── Search Bar ── */}
        <form className="navbar__search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="navbar__search-input"
            aria-label="Search hotels and destinations"
          />
          <button type="submit" className="navbar__search-btn" aria-label="Search">
            {/* Search icon SVG */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </button>
        </form>

        {/* ── Auth Buttons ── */}
        <div className="navbar__auth">
          {isLoggedIn ? (
            /* Logged-in: show user name + dropdown */
            <div className="navbar__user" ref={dropdownRef}>
              <button
                className="navbar__user-btn"
                onClick={() => setShowDropdown((p) => !p)}
                aria-expanded={showDropdown}
                aria-haspopup="true"
              >
                {/* User avatar circle with initial */}
                <span className="navbar__user-avatar">
                  {user?.name?.charAt(0).toUpperCase() || 'U'}
                </span>
                <span className="navbar__user-name">
                  {user?.name?.split(' ')[0] || 'User'}
                </span>
                {/* Chevron icon */}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2.5"
                  strokeLinecap="round" strokeLinejoin="round"
                  style={{ transform: showDropdown ? 'rotate(180deg)' : 'none',
                           transition: 'transform 0.2s' }}>
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {/* Dropdown Menu */}
              {showDropdown && (
                <div className="navbar__dropdown" role="menu">
                  <div className="navbar__dropdown-header">
                    <span className="navbar__dropdown-name">{user?.name}</span>
                    <span className="navbar__dropdown-email">{user?.email}</span>
                  </div>
                  <Link
                    to={ROUTES.BOOKING}
                    className="navbar__dropdown-item"
                    onClick={() => setShowDropdown(false)}
                    role="menuitem"
                  >
                    {/* Bookmark icon */}
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="2">
                      <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>
                    </svg>
                    My Bookings
                  </Link>
                  <Link
                    to={ROUTES.CONTACT}
                    className="navbar__dropdown-item"
                    onClick={() => setShowDropdown(false)}
                    role="menuitem"
                  >
                    {/* Support icon */}
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="2">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                    </svg>
                    Support
                  </Link>
                  <button
                    className="navbar__dropdown-item navbar__dropdown-logout"
                    onClick={handleLogout}
                    role="menuitem"
                  >
                    {/* Logout icon */}
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="2">
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                      <polyline points="16 17 21 12 16 7"/>
                      <line x1="21" y1="12" x2="9" y2="12"/>
                    </svg>
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Logged-out: Login + Signup buttons */
            <>
              <Link to={ROUTES.LOGIN} className="navbar__login-btn">
                {/* Login icon */}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
                  <polyline points="10 17 15 12 10 7"/>
                  <line x1="15" y1="12" x2="3" y2="12"/>
                </svg>
                Login
              </Link>
              <Link to={ROUTES.SIGNUP} className="navbar__signup-btn">
                {/* Signup icon */}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="17 8 12 3 7 8"/>
                  <line x1="12" y1="3" x2="12" y2="15"/>
                </svg>
                Signup
              </Link>
            </>
          )}
        </div>

        {/* ── Mobile Hamburger ── */}
        <button
          className="navbar__hamburger"
          onClick={() => setShowMobileMenu((p) => !p)}
          aria-label="Toggle menu"
          aria-expanded={showMobileMenu}
        >
          <span className={`navbar__hamburger-line ${showMobileMenu ? 'open' : ''}`} />
          <span className={`navbar__hamburger-line ${showMobileMenu ? 'open' : ''}`} />
          <span className={`navbar__hamburger-line ${showMobileMenu ? 'open' : ''}`} />
        </button>

      </div>

      {/* ── Mobile Search (shown below on small screens) ── */}
      {showMobileMenu && (
        <div className="navbar__mobile-panel">
          <form className="navbar__mobile-search" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search hotels, destinations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="navbar__search-input"
            />
            <button type="submit" className="navbar__search-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5"
                strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </button>
          </form>
          {!isLoggedIn && (
            <div className="navbar__mobile-auth">
              <Link to={ROUTES.LOGIN}  className="navbar__login-btn"  onClick={() => setShowMobileMenu(false)}>Login</Link>
              <Link to={ROUTES.SIGNUP} className="navbar__signup-btn" onClick={() => setShowMobileMenu(false)}>Signup</Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
