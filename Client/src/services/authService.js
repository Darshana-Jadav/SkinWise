import API from "../api/api";

export const register = async (body) => {
  const { data } = await API.post("/auth/register", body);
  return data;
};

/* ---------------------------------------------------------
   LOGIN

   Returns { verificationRequired, verificationToken, email }.
   No JWT is issued here, the code has to be verified first.
--------------------------------------------------------- */

export const login = async (body) => {
  const { data } = await API.post("/auth/login", body);
  return data;
};

/* Exchanges the emailed code for a JWT. */
export const verifyOtp = async (body) => {
  const { data } = await API.post("/auth/verify-otp", body);
  return data;
};

export const resendOtp = async (body) => {
  const { data } = await API.post("/auth/resend-otp", body);
  return data;
};

/* ---------------------------------------------------------
   FORGOT / RESET PASSWORD
--------------------------------------------------------- */

export const forgotPassword = async (body) => {
  const { data } = await API.post("/auth/forgot-password", body);
  return data;
};

export const resendResetOtp = async (body) => {
  const { data } = await API.post("/auth/resend-reset-otp", body);
  return data;
};

/* Returns a short lived { resetToken } on success. */
export const verifyResetOtp = async (body) => {
  const { data } = await API.post("/auth/verify-reset-otp", body);
  return data;
};

export const resetPassword = async (body) => {
  const { data } = await API.post("/auth/reset-password", body);
  return data;
};

/* ---------------------------------------------------------
   SESSION
--------------------------------------------------------- */

export const getProfile = async () => {
  const { data } = await API.get("/auth/profile");
  return data;
};

export const logout = () => {
  localStorage.removeItem("token");
};
