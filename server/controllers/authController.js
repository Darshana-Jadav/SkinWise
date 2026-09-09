import prisma from "../utils/prisma.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import nodemailer from "nodemailer";
import generateToken from "../utils/generateToken.js";

/* =========================================================
   EMAIL TRANSPORT
========================================================= */

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

/* =========================================================
   SEND OTP EMAIL
========================================================= */

const sendVerificationEmail = async (email, code) => {
  await transporter.sendMail({
    from: `"SkinWise" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Your SkinWise Verification Code",

    text: `Your SkinWise verification code is ${code}. This code will expire in 10 minutes.`,

    html: `
      <div style="
        font-family: Arial, sans-serif;
        max-width: 520px;
        margin: 0 auto;
        padding: 30px;
        background: #f7f4ea;
        border-radius: 12px;
      ">

        <h2 style="
          color: #4F8F82;
          margin-bottom: 10px;
        ">
          SkinWise
        </h2>

        <p style="color: #333;">
          We received a login request for your SkinWise account.
        </p>

        <p style="color: #333;">
          Your verification code is:
        </p>

        <div style="
          font-size: 32px;
          font-weight: bold;
          letter-spacing: 8px;
          color: #4F8F82;
          background: #ffffff;
          padding: 18px;
          text-align: center;
          border-radius: 10px;
          margin: 20px 0;
        ">
          ${code}
        </div>

        <p style="color: #555;">
          This code will expire in <strong>10 minutes</strong>.
        </p>

        <p style="
          color: #777;
          font-size: 13px;
          margin-top: 25px;
        ">
          If you didn't try to log in to SkinWise, you can safely ignore this email.
        </p>

      </div>
    `,
  });
};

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

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await prisma.user.findUnique({
      where: {
        email: normalizedEmail,
      },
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
        name: name.trim(),
        email: normalizedEmail,
        password: hashedPassword,
      },
    });

    const token = generateToken(user.id);

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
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
   LOGIN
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

    const normalizedEmail = email.trim().toLowerCase();

    const user = await prisma.user.findUnique({
      where: {
        email: normalizedEmail,
      },
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    /* -----------------------------------------
       Credentials are correct.
       DO NOT create JWT yet.
    ----------------------------------------- */

    const code = crypto.randomInt(100000, 1000000).toString();

    const codeHash = await bcrypt.hash(code, 10);

    const expiresAt = new Date(
      Date.now() + 10 * 60 * 1000
    );

    /* Remove previous OTPs for this email */

    await prisma.emailVerification.deleteMany({
      where: {
        email: normalizedEmail,
      },
    });

    /* Create new OTP */

    const verification = await prisma.emailVerification.create({
      data: {
        email: normalizedEmail,
        codeHash,
        expiresAt,
        attempts: 0,
      },
    });

    /* Send OTP */

    try {
      await sendVerificationEmail(
        normalizedEmail,
        code
      );
    } catch (emailError) {

      console.error(
        "Email sending error:",
        emailError
      );

      await prisma.emailVerification.delete({
        where: {
          id: verification.id,
        },
      });

      return res.status(500).json({
        success: false,
        message:
          "Unable to send verification code. Please try again.",
      });
    }

    return res.status(200).json({
      success: true,
      message:
        "Verification code sent to your email",
      verificationRequired: true,
      verificationId: verification.id,
      email: normalizedEmail,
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
   VERIFY OTP
========================================================= */

export const verifyOtp = async (req, res) => {
  try {
    const { verificationId, code } = req.body;

    if (!verificationId || !code) {
      return res.status(400).json({
        success: false,
        message: "Verification ID and code are required",
      });
    }

    const verification =
      await prisma.emailVerification.findUnique({
        where: {
          id: Number(verificationId),
        },
      });

    if (!verification) {
      return res.status(400).json({
        success: false,
        message:
          "Verification request not found. Please login again.",
      });
    }

    /* Check expiration */

    if (new Date() > verification.expiresAt) {

      await prisma.emailVerification.delete({
        where: {
          id: verification.id,
        },
      });

      return res.status(400).json({
        success: false,
        message:
          "Verification code has expired. Please login again.",
      });
    }

    /* Limit attempts */

    if (verification.attempts >= 5) {

      await prisma.emailVerification.delete({
        where: {
          id: verification.id,
        },
      });

      return res.status(429).json({
        success: false,
        message:
          "Too many incorrect attempts. Please login again.",
      });
    }

    /* Compare OTP */

    const isValid = await bcrypt.compare(
      code.toString(),
      verification.codeHash
    );

    if (!isValid) {

      await prisma.emailVerification.update({
        where: {
          id: verification.id,
        },

        data: {
          attempts: {
            increment: 1,
          },
        },
      });

      return res.status(400).json({
        success: false,
        message: "Invalid verification code",
      });
    }

    /* -----------------------------------------
       OTP CORRECT
       NOW we create JWT
    ----------------------------------------- */

    const user = await prisma.user.findUnique({
      where: {
        email: verification.email,
      },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const token = generateToken(user.id);

    /* OTP can no longer be reused */

    await prisma.emailVerification.delete({
      where: {
        id: verification.id,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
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
   RESEND OTP
========================================================= */

export const resendOtp = async (req, res) => {
  try {
    const { verificationId } = req.body;

    if (!verificationId) {
      return res.status(400).json({
        success: false,
        message: "Verification ID is required",
      });
    }

    const verification =
      await prisma.emailVerification.findUnique({
        where: {
          id: Number(verificationId),
        },
      });

    if (!verification) {
      return res.status(400).json({
        success: false,
        message:
          "Verification request not found. Please login again.",
      });
    }

    /* Prevent rapid resend */

    const secondsSinceCreation =
      (Date.now() -
        new Date(verification.createdAt).getTime()) /
      1000;

    if (secondsSinceCreation < 60) {
      const remaining = Math.ceil(
        60 - secondsSinceCreation
      );

      return res.status(429).json({
        success: false,
        message:
          `Please wait ${remaining} seconds before requesting another code.`,
      });
    }

    const code = crypto.randomInt(
      100000,
      1000000
    ).toString();

    const codeHash = await bcrypt.hash(code, 10);

    const expiresAt = new Date(
      Date.now() + 10 * 60 * 1000
    );

    const updatedVerification =
      await prisma.emailVerification.update({
        where: {
          id: verification.id,
        },

        data: {
          codeHash,
          expiresAt,
          attempts: 0,
        },
      });

    try {

      await sendVerificationEmail(
        verification.email,
        code
      );

    } catch (emailError) {

      console.error(
        "Resend email error:",
        emailError
      );

      return res.status(500).json({
        success: false,
        message:
          "Unable to resend verification code.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "New verification code sent",
      verificationId: updatedVerification.id,
    });

  } catch (error) {

    console.error(
      "Resend OTP error:",
      error
    );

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