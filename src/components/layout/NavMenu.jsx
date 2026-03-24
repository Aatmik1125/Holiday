// ============================================
//  HOLIDAY TRIP — NAV MENU COMPONENT
//  File: src/components/layout/NavMenu.jsx
//  The teal bar below the white Navbar
//  Shows: Home Hotel Flights BestSeller...
//  Active link is highlighted white/bold
// ============================================

import { NavLink } from 'react-router-dom';
import { NAV_LINKS } from '../../utils/constants.js';

export default function NavMenu() {
  return (
    <nav className="navmenu" aria-label="Main navigation">
      <div className="navmenu__inner">
        <ul className="navmenu__list">
          {NAV_LINKS.map((link) => (
            <li key={link.path} className="navmenu__item">
              <NavLink
                to={link.path}
                end={link.path === '/'}          /* exact match for Home only */
                className={({ isActive }) =>
                  `navmenu__link ${isActive ? 'navmenu__link--active' : ''}`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
