// ============================================
//  HOLIDAY TRIP — APP ROUTER
//  File: src/App.jsx
//  All page routes are defined here.
//  Navbar + Footer wrap every page.
//  AuthContext wraps the whole app so
//  login state is available everywhere.
// ============================================

import { Routes, Route } from 'react-router-dom';

// ── Layout Components ──
import Navbar   from './components/layout/Navbar.jsx';
import NavMenu  from './components/layout/NavMenu.jsx';
import Footer   from './components/layout/Footer.jsx';

// ── Context Providers ──
import { AuthProvider }   from './context/AuthContext.jsx';
import { SearchProvider } from './context/SearchContext.jsx';

// ── Utility ──
import ProtectedRoute from './components/ui/ProtectedRoute.jsx';

// ── Pages ──
import HomePage          from './pages/HomePage.jsx';
import HotelsPage        from './pages/HotelsPage.jsx';
import HotelDetailPage   from './pages/HotelDetailPage.jsx';
import FlightsPage       from './pages/FlightsPage.jsx';
import FlightResultsPage from './pages/FlightResultsPage.jsx';
import AirTicketsPage    from './pages/AirTicketsPage.jsx';
import RentACarPage      from './pages/RentACarPage.jsx';
import HotDealsPage      from './pages/HotDealsPage.jsx';
import BestSellerPage    from './pages/BestSellerPage.jsx';
import BookingFormPage   from './pages/BookingFormPage.jsx';
import AboutPage         from './pages/AboutPage.jsx';
import NewsPage          from './pages/NewsPage.jsx';
import ContactPage       from './pages/ContactPage.jsx';
import LoginPage         from './pages/LoginPage.jsx';
import SignupPage        from './pages/SignupPage.jsx';
import NotFoundPage      from './pages/NotFoundPage.jsx';

export default function App() {
  return (
    // AuthProvider  — makes login/logout available to every component
    // SearchProvider — makes search state available to every component
    <AuthProvider>
      <SearchProvider>

        {/* Fixed top bar — always visible on every page */}
        <Navbar />
        <NavMenu />

        {/* Page content — shifts down below fixed navbar */}
        <main className="page-content">
          <Routes>

            {/* ── Public Routes ── */}
            <Route path="/"               element={<HomePage />} />
            <Route path="/hotels"         element={<HotelsPage />} />
            <Route path="/hotels/:id"     element={<HotelDetailPage />} />
            <Route path="/flights"        element={<FlightsPage />} />
            <Route path="/flights/results" element={<FlightResultsPage />} />
            <Route path="/air-tickets"    element={<AirTicketsPage />} />
            <Route path="/rent-a-car"     element={<RentACarPage />} />
            <Route path="/hot-deals"      element={<HotDealsPage />} />
            <Route path="/best-seller"    element={<BestSellerPage />} />
            <Route path="/about"          element={<AboutPage />} />
            <Route path="/news"           element={<NewsPage />} />
            <Route path="/contact"        element={<ContactPage />} />

            {/* ── Auth Routes ── */}
            <Route path="/login"          element={<LoginPage />} />
            <Route path="/signup"         element={<SignupPage />} />

            {/* ── Protected Route (must be logged in) ── */}
            <Route
              path="/booking"
              element={
                <ProtectedRoute>
                  <BookingFormPage />
                </ProtectedRoute>
              }
            />

            {/* ── 404 Fallback ── */}
            <Route path="*"              element={<NotFoundPage />} />

          </Routes>
        </main>

        {/* Footer — always visible on every page */}
        <Footer />

      </SearchProvider>
    </AuthProvider>
  );
}
