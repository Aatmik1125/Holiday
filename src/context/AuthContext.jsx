// ============================================
//  HOLIDAY TRIP — AUTH CONTEXT
//  File: src/context/AuthContext.jsx
//  Manages: user login, logout, signup state
//  Used by: Navbar, ProtectedRoute, LoginPage,
//           SignupPage, any component needing
//           to know if user is logged in
// ============================================

import { createContext, useContext, useState, useEffect } from 'react';

// ── 1. Create the context ──
const AuthContext = createContext(null);

// ── 2. Provider Component ──
// Wrap your entire app with this in App.jsx
export function AuthProvider({ children }) {

  // Try to load saved user from localStorage on first render
  // This keeps user logged in even after page refresh
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('holiday_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [isLoading, setIsLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  // Derived state — easy boolean to check anywhere
  const isLoggedIn = user !== null;

  // ── Save user to localStorage whenever it changes ──
  useEffect(() => {
    if (user) {
      localStorage.setItem('holiday_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('holiday_user');
    }
  }, [user]);

  // ── LOGIN ──
  // No real backend — simulates login with mock validation
  // Replace this function body with a real API call later
  const login = async (email, password) => {
    setIsLoading(true);
    setAuthError('');

    try {
      // Simulate network delay (remove when using real API)
      await new Promise((resolve) => setTimeout(resolve, 800));

      // Mock validation — accept any email with password length >= 6
      if (!email || !password) {
        throw new Error('Please fill in all fields.');
      }
      if (password.length < 6) {
        throw new Error('Password must be at least 6 characters.');
      }

      // Mock user object — replace with real API response later
      const mockUser = {
        id:     Date.now(),
        name:   email.split('@')[0],   // Use part before @ as display name
        email:  email,
        avatar: null,
        joinedAt: new Date().toISOString(),
      };

      setUser(mockUser);
      return { success: true };

    } catch (err) {
      setAuthError(err.message);
      return { success: false, error: err.message };
    } finally {
      setIsLoading(false);
    }
  };

  // ── SIGNUP ──
  // Simulates registration — replace body with real API call later
  const signup = async ({ name, email, phone, password, confirmPassword }) => {
    setIsLoading(true);
    setAuthError('');

    try {
      await new Promise((resolve) => setTimeout(resolve, 800));

      // Basic validations
      if (!name || !email || !phone || !password || !confirmPassword) {
        throw new Error('Please fill in all fields.');
      }
      if (password !== confirmPassword) {
        throw new Error('Passwords do not match.');
      }
      if (password.length < 6) {
        throw new Error('Password must be at least 6 characters.');
      }
      if (!/\S+@\S+\.\S+/.test(email)) {
        throw new Error('Please enter a valid email address.');
      }
      if (!/^\d{10}$/.test(phone)) {
        throw new Error('Please enter a valid 10-digit phone number.');
      }

      // Mock user object after successful signup
      const newUser = {
        id:       Date.now(),
        name:     name.trim(),
        email:    email.trim().toLowerCase(),
        phone:    phone.trim(),
        avatar:   null,
        joinedAt: new Date().toISOString(),
      };

      setUser(newUser);
      return { success: true };

    } catch (err) {
      setAuthError(err.message);
      return { success: false, error: err.message };
    } finally {
      setIsLoading(false);
    }
  };

  // ── LOGOUT ──
  const logout = () => {
    setUser(null);
    setAuthError('');
  };

  // ── CLEAR ERROR ──
  // Call this when user starts typing again after an error
  const clearError = () => setAuthError('');

  // ── Everything exposed to the rest of the app ──
  const value = {
    user,           // null | { id, name, email, phone, avatar, joinedAt }
    isLoggedIn,     // boolean — quick check
    isLoading,      // boolean — show spinner during login/signup
    authError,      // string  — display error messages in forms
    login,          // fn(email, password) → { success, error? }
    signup,         // fn({ name, email, phone, password, confirmPassword }) → { success, error? }
    logout,         // fn() → void
    clearError,     // fn() → void
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// ── 3. Custom hook for easy consumption ──
// Usage in any component:
//   const { user, isLoggedIn, login, logout } = useAuth();
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside <AuthProvider>');
  }
  return context;
}

export default AuthContext;
