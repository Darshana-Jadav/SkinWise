import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import { verifyOtp, resendOtp } from "../../services/authService";
import { useCountdown } from "../../hooks/useCountdown";
import { maskEmail, readableError, formatCooldown } from "./authHelpers";
import OtpInput from "./OtpInput";

import "./Login.css";

/*
  Two steps live in this one page:

    "credentials" -> email + password
    "otp"         -> the 6 digit code emailed after the
                     credentials were accepted

  They share the card, the pending email and the verification
  handle, and the OTP step is meaningless without the login
  submission that produced it, so a separate route would only
  add state that has to be passed around.
*/

function Login() {
  const navigate = useNavigate();
  const { login, completeLogin } = useAuth();

  const [step, setStep] = useState("credentials");

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  /* Handed out by /auth/login, exchanged at /auth/verify-otp. */
  const [verification, setVerification] = useState({
    token: "",
    email: "",
  });

  const [code, setCode] = useState("");

  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const { seconds: cooldown, start: startCooldown } = useCountdown(0);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    setError("");
  };

  /* -------------------------------------------------
     STEP 1  -  credentials
  ------------------------------------------------- */

  const handleCredentialsSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setNotice("");

    try {
      setLoading(true);

      const data = await login(form);

      setVerification({
        token: data.verificationToken,
        email: data.email || form.email.trim().toLowerCase(),
      });

      setCode("");
      setStep("otp");
      setNotice(data.message || "Verification code sent to your email");

      startCooldown(data.resendCooldownSeconds ?? 60);
    } catch (err) {
      setError(readableError(err, "Login failed. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  /* -------------------------------------------------
     STEP 2  -  email code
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

      const data = await verifyOtp({
        verificationToken: verification.token,
        code,
      });

      /* Only now does a session exist. */
      completeLogin(data);

      navigate("/");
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

      const data = await resendOtp({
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

  const backToCredentials = () => {
    setStep("credentials");
    setVerification({ token: "", email: "" });
    setCode("");
    setError("");
    setNotice("");
    setForm((prev) => ({ ...prev, password: "" }));
  };

  const busy = loading || resending;

  /* -------------------------------------------------
     RENDER
  ------------------------------------------------- */

  return (
    <div className="login-page">
      <div className="login-card">

        {step === "credentials" && (
          <>
            <h1>Welcome Back</h1>
            <p>Login to your SkinWise account</p>

            <form onSubmit={handleCredentialsSubmit}>

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                disabled={loading}
                autoComplete="email"
                required
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                disabled={loading}
                autoComplete="current-password"
                required
              />

              <Link className="forgot-link" to="/forgot-password">
                Forgot Password?
              </Link>

              {error && <p className="error">{error}</p>}

              <button type="submit" disabled={loading}>
                {loading ? "Sending code..." : "Login"}
              </button>

            </form>

            <p className="register-text">
              Don't have an account?
              <Link to="/register"> Register</Link>
            </p>
          </>
        )}

        {step === "otp" && (
          <>
            <h1>Verify Your Email</h1>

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
                {loading ? "Verifying..." : "Verify & Login"}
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
                onClick={backToCredentials}
                disabled={busy}
              >
                Back to Login
              </button>
            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default Login;
