import prisma from "../utils/prisma.js";
import bcrypt from "bcrypt";
import generateToken from "../utils/generateToken.js";

import {
  sendLoginCodeEmail,
  sendPasswordResetCodeEmail,
} from "../utils/mailer.js";

import {
  generateOtp,
  hashOtp,
  compareOtp,
  generateOpaqueToken,
  hashOpaqueToken,
  minutesFromNow,
  remainingCooldownSeconds,
  secondsUntil,
  isValidOtpFormat,
  LOGIN_OTP_TTL_MINUTES,
  RESET_OTP_TTL_MINUTES,
  RESET_TOKEN_TTL_MINUTES,
  RESEND_COOLDOWN_SECONDS,
  MAX_OTP_ATTEMPTS,
} from "../utils/otp.js";

import {
  normalizeEmail,
  validatePassword,
} from "../utils/validators.js";

/* =========================================================
   SHARED HELPERS
========================================================= */

const PURPOSE = {
  LOGIN: "LOGIN",
  PASSWORD_RESET: "PASSWORD_RESET",
};

/* Public shape of a user. Never includes the password hash. */
const publicUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
});

/*
  Drops every previous verification of this purpose for the email,
  so a newly issued code always invalidates the older one.
*/
const clearVerifications = (email, purpose) =>
  prisma.emailVerification.deleteMany({
    where: { email, purpose },
  });

/* Creates a fresh verification row. */
const createVerification = async (email, purpose, ttlMinutes) => {
  const code = generateOtp();
  const codeHash = await hashOtp(code);
  const verificationToken = generateOpaqueToken();

  await clearVerifications(email, purpose);

  const record = await prisma.emailVerification.create({
    data: {
      token: verificationToken,
      email,
      codeHash,
      purpose,
      expiresAt: minutesFromNow(ttlMinutes),
      attempts: 0,
      lastSentAt: new Date(),
    },
  });

  return { verificationToken, code, record };
};

/*
  Looks a verification up by its opaque handle and validates
  purpose, existence, expiry and attempt count.

  Returns { record } on success or { error: { status, message } }.
  Expired / exhausted records are deleted on the way out.
*/
const loadVerification = async (verificationToken, purpose) => {
  if (typeof verificationToken !== "string" || !verificationToken) {
    return {
      error: {
        status: 400,
        message: "Verification session is missing. Please start again.",
      },
    };
  }

  const record = await prisma.emailVerification.findUnique({
    where: { token: verificationToken },
  });

  if (!record || record.purpose !== purpose) {
    return {
      error: {
        status: 400,
        message: "Verification session not found. Please start again.",
      },
    };
  }

  if (new Date() > record.expiresAt) {
    await prisma.emailVerification.delete({ where: { id: record.id } });

    return {
      error: {
        status: 400,
        message: "This code has expired. Please request a new one.",
      },
    };
  }

  if (record.attempts >= MAX_OTP_ATTEMPTS) {
    await prisma.emailVerification.delete({ where: { id: record.id } });

    return {
      error: {
        status: 429,
        message: "Too many incorrect attempts. Please start again.",
      },
    };
  }

  return { record };
};

/* Housekeeping: removes rows whose code already expired. */
const pruneExpired = (email) =>
  prisma.emailVerification.deleteMany({
    where: { email, expiresAt: { lt: new Date() } },
  });

/* Message shown when an incorrect code is submitted. */
const wrongCodeMessage = (attemptsLeft) =>
  attemptsLeft
    ? `Incorrect code. ${attemptsLeft} ${
        attemptsLeft === 1 ? "attempt" : "attempts"
      } remaining.`
    : "Too many incorrect attempts. Please start again.";

/* =========================================================
   REGISTER
========================================================= */

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields",
      });
    }

    const normalizedEmail = normalizeEmail(email);

    if (!normalizedEmail) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address",
      });
    }

    const passwordError = validatePassword(password);

    if (passwordError) {
      return res.status(400).json({
        success: false,
        message: passwordError,
      });
    }

    const existingUser = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name: String(name).trim(),
        email: normalizedEmail,
        password: hashedPassword,
      },
    });

    const token = generateToken(user.id);

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      token,
      user: publicUser(user),
    });
  } catch (error) {
    console.error("Register error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

/* =========================================================
   LOGIN  ->  step 1, credentials only, no JWT yet
========================================================= */

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields",
      });
    }

    const normalizedEmail = normalizeEmail(email);

    if (!normalizedEmail) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const user = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    /* -----------------------------------------
       Credentials are correct.
       DO NOT create a JWT yet.
    ----------------------------------------- */

    await pruneExpired(normalizedEmail);

    const { verificationToken, code, record } = await createVerification(
      normalizedEmail,
      PURPOSE.LOGIN,
      LOGIN_OTP_TTL_MINUTES
    );

    try {
      await sendLoginCodeEmail(normalizedEmail, code, LOGIN_OTP_TTL_MINUTES);
    } catch (emailError) {
      console.error("Login code email error:", emailError.message);

      await prisma.emailVerification.delete({ where: { id: record.id } });

      return res.status(502).json({
        success: false,
        message: "Unable to send the verification code. Please try again.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Verification code sent to your email",
      verificationRequired: true,
      verificationToken,
      email: normalizedEmail,
      expiresInSeconds: secondsUntil(record.expiresAt),
      resendCooldownSeconds: RESEND_COOLDOWN_SECONDS,
    });
  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

/* =========================================================
   VERIFY LOGIN OTP  ->  step 2, the JWT is issued here
========================================================= */

export const verifyOtp = async (req, res) => {
  try {
    const { verificationToken, code } = req.body;

    if (!isValidOtpFormat(code)) {
      return res.status(400).json({
        success: false,
        message: "Please enter the 6-digit code",
      });
    }

    const { record, error } = await loadVerification(
      verificationToken,
      PURPOSE.LOGIN
    );

    if (error) {
      return res.status(error.status).json({
        success: false,
        message: error.message,
      });
    }

    const isValid = await compareOtp(code.trim(), record.codeHash);

    if (!isValid) {
      const updated = await prisma.emailVerification.update({
        where: { id: record.id },
        data: { attempts: { increment: 1 } },
      });

      const attemptsLeft = Math.max(0, MAX_OTP_ATTEMPTS - updated.attempts);

      return res.status(400).json({
        success: false,
        message: wrongCodeMessage(attemptsLeft),
        attemptsLeft,
      });
    }

    const user = await prisma.user.findUnique({
      where: { email: record.email },
    });

    /* The code is consumed whether or not the account still exists. */
    await prisma.emailVerification.delete({ where: { id: record.id } });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Account not found",
      });
    }

    const token = generateToken(user.id);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: publicUser(user),
    });
  } catch (error) {
    console.error("OTP verification error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

/* =========================================================
   RESEND LOGIN OTP
========================================================= */

export const resendOtp = async (req, res) => {
  try {
    const { verificationToken } = req.body;

    const { record, error } = await loadVerification(
      verificationToken,
      PURPOSE.LOGIN
    );

    if (error) {
      return res.status(error.status).json({
        success: false,
        message: error.message,
      });
    }

    const cooldown = remainingCooldownSeconds(record.lastSentAt);

    if (cooldown > 0) {
      return res.status(429).json({
        success: false,
        message: `Please wait ${cooldown} seconds before requesting another code.`,
        retryAfterSeconds: cooldown,
      });
    }

    /* A new code replaces the old one and resets the attempt counter. */

    const code = generateOtp();
    const codeHash = await hashOtp(code);

    const updated = await prisma.emailVerification.update({
      where: { id: record.id },
      data: {
        codeHash,
        expiresAt: minutesFromNow(LOGIN_OTP_TTL_MINUTES),
        attempts: 0,
        lastSentAt: new Date(),
      },
    });

    try {
      await sendLoginCodeEmail(record.email, code, LOGIN_OTP_TTL_MINUTES);
    } catch (emailError) {
      console.error("Resend login code email error:", emailError.message);

      return res.status(502).json({
        success: false,
        message: "Unable to resend the verification code. Please try again.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "A new verification code has been sent",
      verificationToken: updated.token,
      expiresInSeconds: secondsUntil(updated.expiresAt),
      resendCooldownSeconds: RESEND_COOLDOWN_SECONDS,
    });
  } catch (error) {
    console.error("Resend OTP error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

/* =========================================================
   FORGOT PASSWORD  ->  step 1, request a reset code

   The response never reveals whether the account exists.
========================================================= */

const GENERIC_FORGOT_MESSAGE =
  "If an account exists with this email, a verification code has been sent.";

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const normalizedEmail = normalizeEmail(email);

    if (!normalizedEmail) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address",
      });
    }

    /* Identical body whether or not the account exists. */
    const genericResponse = (verificationToken) =>
      res.status(200).json({
        success: true,
        message: GENERIC_FORGOT_MESSAGE,
        verificationToken,
        email: normalizedEmail,
        expiresInSeconds: RESET_OTP_TTL_MINUTES * 60,
        resendCooldownSeconds: RESEND_COOLDOWN_SECONDS,
      });

    const user = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (!user) {
      /*
        Decoy handle. Nothing is stored against it, so a code
        entered here fails exactly like a wrong code would.
      */
      return genericResponse(generateOpaqueToken());
    }

    await pruneExpired(normalizedEmail);

    /* Honour the cooldown for accounts that just asked for a code. */
    const existing = await prisma.emailVerification.findFirst({
      where: { email: normalizedEmail, purpose: PURPOSE.PASSWORD_RESET },
    });

    if (existing && remainingCooldownSeconds(existing.lastSentAt) > 0) {
      return genericResponse(existing.token);
    }

    const { verificationToken, code, record } = await createVerification(
      normalizedEmail,
      PURPOSE.PASSWORD_RESET,
      RESET_OTP_TTL_MINUTES
    );

    try {
      await sendPasswordResetCodeEmail(
        normalizedEmail,
        code,
        RESET_OTP_TTL_MINUTES
      );
    } catch (emailError) {
      console.error("Reset code email error:", emailError.message);

      await prisma.emailVerification.delete({ where: { id: record.id } });

      return res.status(502).json({
        success: false,
        message: "Unable to send the verification code. Please try again.",
      });
    }

    return genericResponse(verificationToken);
  } catch (error) {
    console.error("Forgot password error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

/* =========================================================
   RESEND PASSWORD RESET OTP
========================================================= */

export const resendResetOtp = async (req, res) => {
  try {
    const { verificationToken } = req.body;

    const { record, error } = await loadVerification(
      verificationToken,
      PURPOSE.PASSWORD_RESET
    );

    if (error) {
      return res.status(error.status).json({
        success: false,
        message: error.message,
      });
    }

    const cooldown = remainingCooldownSeconds(record.lastSentAt);

    if (cooldown > 0) {
      return res.status(429).json({
        success: false,
        message: `Please wait ${cooldown} seconds before requesting another code.`,
        retryAfterSeconds: cooldown,
      });
    }

    const code = generateOtp();
    const codeHash = await hashOtp(code);

    const updated = await prisma.emailVerification.update({
      where: { id: record.id },
      data: {
        codeHash,
        expiresAt: minutesFromNow(RESET_OTP_TTL_MINUTES),
        attempts: 0,
        lastSentAt: new Date(),

        /* Any previously verified state is revoked. */
        verifiedAt: null,
        resetTokenHash: null,
        resetTokenExpiresAt: null,
      },
    });

    try {
      await sendPasswordResetCodeEmail(
        record.email,
        code,
        RESET_OTP_TTL_MINUTES
      );
    } catch (emailError) {
      console.error("Resend reset code email error:", emailError.message);

      return res.status(502).json({
        success: false,
        message: "Unable to resend the verification code. Please try again.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "A new verification code has been sent",
      verificationToken: updated.token,
      expiresInSeconds: secondsUntil(updated.expiresAt),
      resendCooldownSeconds: RESEND_COOLDOWN_SECONDS,
    });
  } catch (error) {
    console.error("Resend reset OTP error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

/* =========================================================
   VERIFY PASSWORD RESET OTP  ->  step 2

   On success the code is retired and a short lived reset
   token is handed out. No JWT and no session is created.
========================================================= */

export const verifyResetOtp = async (req, res) => {
  try {
    const { verificationToken, code } = req.body;

    if (!isValidOtpFormat(code)) {
      return res.status(400).json({
        success: false,
        message: "Please enter the 6-digit code",
      });
    }

    const { record, error } = await loadVerification(
      verificationToken,
      PURPOSE.PASSWORD_RESET
    );

    if (error) {
      return res.status(error.status).json({
        success: false,
        message: error.message,
      });
    }

    /* A code that was already exchanged cannot be replayed. */
    if (record.verifiedAt) {
      return res.status(400).json({
        success: false,
        message: "This code has already been used. Please request a new one.",
      });
    }

    const isValid = await compareOtp(code.trim(), record.codeHash);

    if (!isValid) {
      const updated = await prisma.emailVerification.update({
        where: { id: record.id },
        data: { attempts: { increment: 1 } },
      });

      const attemptsLeft = Math.max(0, MAX_OTP_ATTEMPTS - updated.attempts);

      return res.status(400).json({
        success: false,
        message: wrongCodeMessage(attemptsLeft),
        attemptsLeft,
      });
    }

    const resetToken = generateOpaqueToken();

    await prisma.emailVerification.update({
      where: { id: record.id },
      data: {
        verifiedAt: new Date(),
        resetTokenHash: hashOpaqueToken(resetToken),
        resetTokenExpiresAt: minutesFromNow(RESET_TOKEN_TTL_MINUTES),

        /* The OTP itself can no longer match anything. */
        codeHash: "",
      },
    });

    return res.status(200).json({
      success: true,
      message: "Code verified. You can now set a new password.",
      resetToken,
      expiresInSeconds: RESET_TOKEN_TTL_MINUTES * 60,
    });
  } catch (error) {
    console.error("Verify reset OTP error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

/* =========================================================
   RESET PASSWORD  ->  step 3
========================================================= */

export const resetPassword = async (req, res) => {
  try {
    const { resetToken, password, confirmPassword } = req.body;

    if (typeof resetToken !== "string" || !resetToken) {
      return res.status(400).json({
        success: false,
        message: "Reset session is missing. Please start again.",
      });
    }

    const passwordError = validatePassword(password);

    if (passwordError) {
      return res.status(400).json({
        success: false,
        message: passwordError,
      });
    }

    if (confirmPassword !== undefined && password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match",
      });
    }

    const record = await prisma.emailVerification.findUnique({
      where: { resetTokenHash: hashOpaqueToken(resetToken) },
    });

    const isUsable =
      record &&
      record.purpose === PURPOSE.PASSWORD_RESET &&
      record.verifiedAt &&
      record.resetTokenExpiresAt &&
      new Date() <= record.resetTokenExpiresAt;

    if (!isUsable) {
      if (record) {
        await prisma.emailVerification.delete({ where: { id: record.id } });
      }

      return res.status(400).json({
        success: false,
        message: "This reset session has expired. Please start again.",
      });
    }

    const user = await prisma.user.findUnique({
      where: { email: record.email },
    });

    if (!user) {
      await prisma.emailVerification.delete({ where: { id: record.id } });

      return res.status(400).json({
        success: false,
        message: "This reset session has expired. Please start again.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    /* Update the password and burn the reset session together. */
    await prisma.$transaction([
      prisma.user.update({
        where: { id: user.id },
        data: { password: hashedPassword },
      }),

      prisma.emailVerification.deleteMany({
        where: { email: record.email },
      }),
    ]);

    return res.status(200).json({
      success: true,
      message:
        "Password reset successfully. You can now log in with your new password.",
    });
  } catch (error) {
    console.error("Reset password error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

/* =========================================================
   PROFILE
========================================================= */

export const getProfile = async (req, res) => {
  return res.status(200).json({
    success: true,
    user: req.user,
  });
};
