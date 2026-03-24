// ============================================
//  HOLIDAY TRIP — FOOTER COMPONENT
//  File: src/components/layout/Footer.jsx
//  Shows: Links, social icons, copyright
// ============================================

import { Link } from 'react-router-dom';
import { ROUTES, SUPPORT_EMAIL, SUPPORT_PHONE, SOCIAL_LINKS, APP_NAME } from '../../utils/constants.js';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner">

        {/* ── Brand Column ── */}
        <div className="footer__col footer__col--brand">
          <Link to={ROUTES.HOME}>
            <img src="/images/logo.png" alt="Holiday" className="footer__logo" />
          </Link>
          <p className="footer__tagline">
            Your trusted travel companion. Book hotels, flights, and cars — all in one place.
          </p>
          {/* Social icons */}
          <div className="footer__socials">
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noreferrer"
               className="footer__social-link" aria-label="Instagram">
              {/* Instagram SVG */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
              </svg>
            </a>
            <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noreferrer"
               className="footer__social-link" aria-label="Facebook">
              {/* Facebook SVG */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
            <a href={SOCIAL_LINKS.twitter} target="_blank" rel="noreferrer"
               className="footer__social-link" aria-label="Twitter">
              {/* Twitter/X SVG */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
              </svg>
            </a>
            <a href={SOCIAL_LINKS.email}
               className="footer__social-link" aria-label="Email">
              {/* Mail SVG */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
            </a>
          </div>
        </div>

        {/* ── Quick Links ── */}
        <div className="footer__col">
          <h4 className="footer__heading">Quick Links</h4>
          <ul className="footer__links">
            <li><Link to={ROUTES.HOME}>Home</Link></li>
            <li><Link to={ROUTES.HOTELS}>Hotels</Link></li>
            <li><Link to={ROUTES.FLIGHTS}>Flights</Link></li>
            <li><Link to={ROUTES.RENT_A_CAR}>Rent A Car</Link></li>
            <li><Link to={ROUTES.HOT_DEALS}>Hot Deals</Link></li>
            <li><Link to={ROUTES.BEST_SELLER}>Best Seller</Link></li>
          </ul>
        </div>

        {/* ── Company ── */}
        <div className="footer__col">
          <h4 className="footer__heading">Company</h4>
          <ul className="footer__links">
            <li><Link to={ROUTES.ABOUT}>About Us</Link></li>
            <li><Link to={ROUTES.NEWS}>Travel News</Link></li>
            <li><Link to={ROUTES.CONTACT}>Contact Us</Link></li>
            <li><Link to={ROUTES.LOGIN}>Login</Link></li>
            <li><Link to={ROUTES.SIGNUP}>Sign Up</Link></li>
          </ul>
        </div>

        {/* ── Contact Info ── */}
        <div className="footer__col">
          <h4 className="footer__heading">Contact Us</h4>
          <ul className="footer__contact-list">
            <li>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
              <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
            </li>
            <li>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.61 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.09 6.09l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              <a href={`tel:${SUPPORT_PHONE}`}>{SUPPORT_PHONE}</a>
            </li>
            <li>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
              <span>24x7 For your help</span>
            </li>
          </ul>
        </div>

      </div>

      {/* ── Bottom Bar ── */}
      <div className="footer__bottom">
        <p className="footer__copyright">
          © {currentYear} {APP_NAME}. All rights reserved.
        </p>
        <div className="footer__legal">
          <a href="#">Privacy Policy</a>
          <span>·</span>
          <a href="#">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
