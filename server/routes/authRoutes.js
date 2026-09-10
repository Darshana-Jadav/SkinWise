import express from "express";

import {
  register,
  login,
  verifyOtp,
  resendOtp,
  forgotPassword,
  resendResetOtp,
  verifyResetOtp,
  resetPassword,
  getProfile,
} from "../controllers/authController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", register);

/* ---- Login + email code verification ---- */

router.post("/login", login);

router.post("/verify-otp", verifyOtp);

router.post("/resend-otp", resendOtp);

/* ---- Forgot / reset password ---- */

router.post("/forgot-password", forgotPassword);

router.post("/resend-reset-otp", resendResetOtp);

router.post("/verify-reset-otp", verifyResetOtp);

router.post("/reset-password", resetPassword);

/* ---- Session ---- */

router.get("/profile", protect, getProfile);

export default router;
