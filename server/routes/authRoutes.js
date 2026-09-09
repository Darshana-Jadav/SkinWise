import express from "express";

import {
  register,
  login,
  verifyOtp,
  resendOtp,
  getProfile,
} from "../controllers/authController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", register);

router.post("/login", login);

router.post("/verify-otp", verifyOtp);

router.post("/resend-otp", resendOtp);

router.get("/profile", protect, getProfile);

export default router;