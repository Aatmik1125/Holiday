// ============================================
//  HOLIDAY TRIP — FORM VALIDATORS
//  File: src/utils/validators.js
//  Pure functions — take a value, return
//  an error string or empty string ''
//  Empty string '' means VALID
//  Used by: LoginForm, SignupForm,
//           ContactPage, BookingForm
// ============================================

// ── Email ──
export const validateEmail = (email) => {
  if (!email || !email.trim())
    return 'Email is required.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
    return 'Please enter a valid email address.';
  return '';
};

// ── Password ──
export const validatePassword = (password) => {
  if (!password)
    return 'Password is required.';
  if (password.length < 6)
    return 'Password must be at least 6 characters.';
  return '';
};

// ── Confirm Password ──
export const validateConfirmPassword = (password, confirmPassword) => {
  if (!confirmPassword)
    return 'Please confirm your password.';
  if (password !== confirmPassword)
    return 'Passwords do not match.';
  return '';
};

// ── Full Name ──
export const validateName = (name) => {
  if (!name || !name.trim())
    return 'Name is required.';
  if (name.trim().length < 2)
    return 'Name must be at least 2 characters.';
  if (name.trim().length > 60)
    return 'Name must be under 60 characters.';
  return '';
};

// ── Phone Number (10-digit Indian format) ──
export const validatePhone = (phone) => {
  if (!phone || !phone.trim())
    return 'Phone number is required.';
  if (!/^\d{10}$/.test(phone.trim()))
    return 'Enter a valid 10-digit phone number.';
  return '';
};

// ── Required Field (generic) ──
export const validateRequired = (value, fieldName = 'This field') => {
  if (!value || !String(value).trim())
    return `${fieldName} is required.`;
  return '';
};

// ── Date — must not be in the past ──
export const validateFutureDate = (dateStr, fieldName = 'Date') => {
  if (!dateStr)
    return `${fieldName} is required.`;
  const selected = new Date(dateStr);
  const today    = new Date();
  today.setHours(0, 0, 0, 0);
  if (selected < today)
    return `${fieldName} cannot be in the past.`;
  return '';
};

// ── Check-out must be after check-in ──
export const validateCheckoutAfterCheckin = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return '';
  if (new Date(checkOut) <= new Date(checkIn))
    return 'Check-out must be after check-in date.';
  return '';
};

// ── Message / Textarea ──
export const validateMessage = (message) => {
  if (!message || !message.trim())
    return 'Message is required.';
  if (message.trim().length < 10)
    return 'Message must be at least 10 characters.';
  if (message.trim().length > 1000)
    return 'Message must be under 1000 characters.';
  return '';
};

// ── Destination ──
export const validateDestination = (destination) => {
  if (!destination || !destination.trim())
    return 'Destination is required.';
  return '';
};

// ── Validate entire Login form at once ──
// Returns: { email: '', password: '' } — empty strings = valid
export const validateLoginForm = ({ email, password }) => ({
  email:    validateEmail(email),
  password: validatePassword(password),
});

// ── Validate entire Signup form at once ──
export const validateSignupForm = ({ name, email, phone, password, confirmPassword }) => ({
  name:            validateName(name),
  email:           validateEmail(email),
  phone:           validatePhone(phone),
  password:        validatePassword(password),
  confirmPassword: validateConfirmPassword(password, confirmPassword),
});

// ── Validate Contact form ──
export const validateContactForm = ({ name, email, phone, message }) => ({
  name:    validateName(name),
  email:   validateEmail(email),
  phone:   validatePhone(phone),
  message: validateMessage(message),
});

// ── Validate Booking form ──
export const validateBookingForm = ({ fullName, destination, phone, startDate, endDate }) => ({
  fullName:    validateName(fullName),
  destination: validateDestination(destination),
  phone:       validatePhone(phone),
  startDate:   validateFutureDate(startDate, 'Start date'),
  endDate:     validateCheckoutAfterCheckin(startDate, endDate) ||
               validateFutureDate(endDate, 'End date'),
});

// ── Check if a form errors object has any errors ──
// Usage: if (hasErrors(errors)) return;  // stop submission
export const hasErrors = (errorsObj) =>
  Object.values(errorsObj).some((msg) => msg !== '');