import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  forgotPassword,
  resendResetOtp,
  verifyResetOtp,
  resetPassword,
} from "../../services/authService";

import { useCountdown } from "../../hooks/useCountdown";
import { maskEmail, readableError, formatCooldown } from "./authHelpers";
import OtpInput from "./OtpInput";

import "./Login.css";

/*
  Steps:  "email"  ->  "otp"  ->  "password"  ->  "done"

  Kept out of Login.jsx on purpose: this is a self contained
  recovery flow that never touches the auth session, and giving
  it its own /forgot-password route means the browser back button
  and a direct link both behave sensibly.
*/

/* Mirrors validatePassword() on the server. */
const validatePassword = (password) => {
  if (password.length < 8) return "Password must be at least 8 characters";
  if (!/[A-Za-z]/.test(password)) return "Password must contain at least one letter";
  if (!/\d/.test(password)) return "Password must contain at least one number";
  return null;
};

function ForgotPassword() {
  const navigate = useNavigate();

  const [step, setStep] = useState("email");

  const [email, setEmail] = useState("");

  const [verification, setVerification] = useState({
    token: "",
    email: "",
  });

  const [code, setCode] = useState("");
  const [resetToken, setResetToken] = useState("");

  const [passwords, setPasswords] = useState({
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const { seconds: cooldown, start: startCooldown } = useCountdown(0);

  const busy = loading || resending;

  /* -------------------------------------------------
     STEP 1  -  request a reset code
  ------------------------------------------------- */

  const handleEmailSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setNotice("");

    try {
      setLoading(true);

      const data = await forgotPassword({ email });

      setVerification({
        token: data.verificationToken,
        email: data.email || email.trim().toLowerCase(),
      });

      setCode("");
      setStep("otp");
      setNotice(data.message);

      startCooldown(data.resendCooldownSeconds ?? 60);
    } catch (err) {
      setError(readableError(err, "Unable to send the code. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  /* -------------------------------------------------
     STEP 2  -  verify the reset code
  ------------------------------------------------- */

  const handleOtpSubmit = async (e) => {
    e.preventDefault();

    if (code.length !== 6) {
      setError("Please enter all 6 digits");
      return;
    }

    setError("");
    setNotice("");

    try {
      setLoading(true);

      const data = await verifyResetOtp({
        verificationToken: verification.token,
        code,
      });

      setResetToken(data.resetToken);
      setStep("password");
      setNotice("");
    } catch (err) {
      setError(readableError(err, "Verification failed. Please try again."));
      setCode("");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (cooldown > 0 || resending) return;

    setError("");
    setNotice("");

    try {
      setResending(true);

      const data = await resendResetOtp({
        verificationToken: verification.token,
      });

      setVerification((prev) => ({
        ...prev,
        token: data.verificationToken || prev.token,
      }));

      setCode("");
      setNotice(data.message || "A new verification code has been sent");

      startCooldown(data.resendCooldownSeconds ?? 60);
    } catch (err) {
      const retryAfter = err?.response?.data?.retryAfterSeconds;

      if (retryAfter) {
        startCooldown(retryAfter);
      }

      setError(readableError(err, "Unable to resend the code right now."));
    } finally {
      setResending(false);
    }
  };

  /* -------------------------------------------------
     STEP 3  -  choose a new password
  ------------------------------------------------- */

  const handlePasswordChange = (e) => {
    setPasswords((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    setError("");
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();

    const localError = validatePassword(passwords.password);

    if (localError) {
      setError(localError);
      return;
    }

    if (passwords.password !== passwords.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setError("");

    try {
      setLoading(true);

      await resetPassword({
        resetToken,
        password: passwords.password,
        confirmPassword: passwords.confirmPassword,
      });

      /* Nothing sensitive is kept around once we are done. */
      setResetToken("");
      setPasswords({ password: "", confirmPassword: "" });
      setStep("done");
    } catch (err) {
      setError(readableError(err, "Unable to reset your password. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  const restart = () => {
    setStep("email");
    setVerification({ token: "", email: "" });
    setCode("");
    setResetToken("");
    setError("");
    setNotice("");
  };

  /* -------------------------------------------------
     RENDER
  ------------------------------------------------- */

  return (
    <div className="login-page">
      <div className="login-card">

        {step === "email" && (
          <>
            <h1>Forgot Password</h1>
            <p>
              Enter the email address linked to your SkinWise
              account and we'll send you a reset code.
            </p>

            <form onSubmit={handleEmailSubmit}>

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                disabled={loading}
                autoComplete="email"
                required
              />

              {error && <p className="error">{error}</p>}

              <button type="submit" disabled={loading}>
                {loading ? "Sending code..." : "Send Reset Code"}
              </button>

            </form>

            <p className="register-text">
              <Link to="/login">Back to Login</Link>
            </p>
          </>
        )}

        {step === "otp" && (
          <>
            <h1>Enter Reset Code</h1>

            <p>
              Enter the 6-digit verification code sent to
              {" "}
              <strong className="otp-email">
                {maskEmail(verification.email)}
              </strong>
            </p>

            <form onSubmit={handleOtpSubmit}>

              <OtpInput
                value={code}
                onChange={(next) => {
                  setCode(next);
                  setError("");
                }}
                disabled={busy}
              />

              {error && <p className="error">{error}</p>}
              {!error && notice && <p className="notice">{notice}</p>}

              <button type="submit" disabled={busy || code.length !== 6}>
                {loading ? "Verifying..." : "Verify Code"}
              </button>

            </form>

            <div className="otp-actions">
              <button
                type="button"
                className="link-button"
                onClick={handleResend}
                disabled={busy || cooldown > 0}
              >
                {resending
                  ? "Sending..."
                  : cooldown > 0
                  ? `Resend Code in ${formatCooldown(cooldown)}`
                  : "Resend Code"}
              </button>

              <button
                type="button"
                className="link-button subtle"
                onClick={restart}
                disabled={busy}
              >
                Use a different email
              </button>
            </div>
          </>
        )}

        {step === "password" && (
          <>
            <h1>Reset Password</h1>
            <p>Choose a new password for your SkinWise account.</p>

            <form onSubmit={handlePasswordSubmit}>

              <input
                type="password"
                name="password"
                placeholder="New Password"
                value={passwords.password}
                onChange={handlePasswordChange}
                disabled={loading}
                autoComplete="new-password"
                required
              />

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm New Password"
                value={passwords.confirmPassword}
                onChange={handlePasswordChange}
                disabled={loading}
                autoComplete="new-password"
                required
              />

              <p className="password-hint">
                At least 8 characters, including a letter and a number.
              </p>

              {error && <p className="error">{error}</p>}

              <button type="submit" disabled={loading}>
                {loading ? "Resetting..." : "Reset Password"}
              </button>

            </form>

            <p className="register-text">
              <Link to="/login">Back to Login</Link>
            </p>
          </>
        )}

        {step === "done" && (
          <>
            <div className="auth-success-icon" aria-hidden="true">✓</div>

            <h1>Password Reset</h1>

            <p>
              Password reset successfully. You can now log in
              with your new password.
            </p>

            <button type="button" onClick={() => navigate("/login")}>
              Back to Login
            </button>
          </>
        )}

      </div>
    </div>
  );
}

export default ForgotPassword;
