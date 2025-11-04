/**
 * Validate email address
 * @param {string} email
 * @returns {boolean}
 */
export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

/**
 * Validate phone number
 * @param {string} phone
 * @returns {boolean}
 */
export const validatePhone = (phone) => {
  const regex = /^\+?[\d\s-()]+$/;
  return regex.test(phone);
};

/**
 * Validate credit card number (Luhn algorithm)
 * @param {string} cardNumber
 * @returns {boolean}
 */
export const validateCardNumber = (cardNumber) => {
  const sanitized = cardNumber.replace(/\s/g, '');
  if (!/^\d+$/.test(sanitized)) return false;

  let sum = 0;
  let isEven = false;

  for (let i = sanitized.length - 1; i >= 0; i--) {
    let digit = parseInt(sanitized[i]);

    if (isEven) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }

    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
};

/**
 * Validate CVV
 * @param {string} cvv
 * @returns {boolean}
 */
export const validateCVV = (cvv) => {
  return /^\d{3,4}$/.test(cvv);
};

/**
 * Validate ZIP code
 * @param {string} zip
 * @returns {boolean}
 */
export const validateZip = (zip) => {
  return /^\d{5}(-\d{4})?$/.test(zip);
};

/**
 * Sanitize input to prevent XSS
 * @param {string} input
 * @returns {string}
 */
export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  return input.replace(/[<>]/g, '');
};

/**
 * Validate required field
 * @param {*} value
 * @returns {string|null}
 */
export const validateRequired = (value) => {
  if (!value || (typeof value === 'string' && value.trim() === '')) {
    return 'This field is required';
  }
  return null;
};

/**
 * Validate minimum length
 * @param {string} value
 * @param {number} minLength
 * @returns {string|null}
 */
export const validateMinLength = (value, minLength) => {
  if (value && value.length < minLength) {
    return `Must be at least ${minLength} characters`;
  }
  return null;
};

/**
 * Validate maximum length
 * @param {string} value
 * @param {number} maxLength
 * @returns {string|null}
 */
export const validateMaxLength = (value, maxLength) => {
  if (value && value.length > maxLength) {
    return `Must be no more than ${maxLength} characters`;
  }
  return null;
};
