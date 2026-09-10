/* =========================================================
   INPUT VALIDATION

   Small, dependency free helpers shared by the auth
   controller. They only ever return user-safe messages.
========================================================= */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const MIN_PASSWORD_LENGTH = 8;
export const MAX_PASSWORD_LENGTH = 72; // bcrypt truncates beyond 72 bytes

/** Trimmed + lowercased email, or null when the input is unusable. */
export const normalizeEmail = (email) => {
  if (typeof email !== "string") return null;

  const normalized = email.trim().toLowerCase();

  if (!normalized || normalized.length > 254) return null;
  if (!EMAIL_REGEX.test(normalized)) return null;

  return normalized;
};

export const isValidEmail = (email) => normalizeEmail(email) !== null;

/**
 * Returns null when the password is acceptable,
 * otherwise a message that can be shown to the user as-is.
 */
export const validatePassword = (password) => {
  if (typeof password !== "string" || !password) {
    return "Password is required";
  }

  if (password.length < MIN_PASSWORD_LENGTH) {
    return `Password must be at least ${MIN_PASSWORD_LENGTH} characters`;
  }

  if (Buffer.byteLength(password, "utf8") > MAX_PASSWORD_LENGTH) {
    return `Password must be at most ${MAX_PASSWORD_LENGTH} characters`;
  }

  if (!/[A-Za-z]/.test(password)) {
    return "Password must contain at least one letter";
  }

  if (!/\d/.test(password)) {
    return "Password must contain at least one number";
  }

  return null;
};
