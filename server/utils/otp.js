import crypto from "crypto";
import bcrypt from "bcrypt";

/* =========================================================
   OTP / VERIFICATION HELPERS

   One place for every constant and primitive used by the
   login-OTP and password-reset flows.
========================================================= */

export const OTP_LENGTH = 6;

/* Login codes are short lived, reset codes get a little longer */
export const LOGIN_OTP_TTL_MINUTES = 5;
export const RESET_OTP_TTL_MINUTES = 10;

/* Seconds a user must wait between two "Resend code" requests */
export const RESEND_COOLDOWN_SECONDS = 60;

/* Wrong codes allowed before the verification is thrown away */
export const MAX_OTP_ATTEMPTS = 5;

/* Lifetime of the credential handed out after a reset code is verified */
export const RESET_TOKEN_TTL_MINUTES = 10;

const BCRYPT_ROUNDS = 10;

/**
 * Cryptographically secure 6 digit code, zero padded so that
 * codes like "004312" are possible.
 */
export const generateOtp = () => {
  const max = 10 ** OTP_LENGTH;

  return crypto
    .randomInt(0, max)
    .toString()
    .padStart(OTP_LENGTH, "0");
};

/** OTPs are stored hashed, never in plain text. */
export const hashOtp = (code) => bcrypt.hash(code, BCRYPT_ROUNDS);

export const compareOtp = (code, codeHash) =>
  bcrypt.compare(code, codeHash);

/**
 * Opaque handle / bearer token.
 * 256 bits of entropy, so a fast SHA-256 digest is enough
 * (bcrypt is only needed for low entropy secrets like OTPs).
 */
export const generateOpaqueToken = () =>
  crypto.randomBytes(32).toString("hex");

export const hashOpaqueToken = (token) =>
  crypto.createHash("sha256").update(token).digest("hex");

export const minutesFromNow = (minutes) =>
  new Date(Date.now() + minutes * 60 * 1000);

/** Seconds still left on the resend cooldown (0 when it has elapsed). */
export const remainingCooldownSeconds = (lastSentAt) => {
  const elapsed = (Date.now() - new Date(lastSentAt).getTime()) / 1000;

  return Math.max(0, Math.ceil(RESEND_COOLDOWN_SECONDS - elapsed));
};

/** Seconds still left before a code expires (0 when already expired). */
export const secondsUntil = (date) =>
  Math.max(
    0,
    Math.ceil((new Date(date).getTime() - Date.now()) / 1000)
  );

/**
 * Constant shape check used by every endpoint that accepts a code.
 * Keeps malformed input from ever reaching bcrypt.
 */
export const isValidOtpFormat = (code) =>
  typeof code === "string" && /^\d{6}$/.test(code.trim());
