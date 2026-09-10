import { createContext, useContext, useEffect, useState } from "react";
import {
  login as loginService,
  register as registerService,
  getProfile,
  logout as logoutService,
} from "../services/authService";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      const token = localStorage.getItem("token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const data = await getProfile();
        setUser(data.user);
      } catch (err) {
        console.error(err);
        logoutService();
      } finally {
        setLoading(false);
      }
    }

    loadUser();
  }, []);

  /*
    Step 1 of login: credentials only.
    The backend replies with a verification handle, not a JWT,
    so nothing is persisted here yet.
  */
  async function login(credentials) {
    return loginService(credentials);
  }

  /*
    Step 2 of login: called with the response of /auth/verify-otp
    once the emailed code has been accepted. This is the only
    place in the login flow that creates a session.
  */
  function completeLogin(data) {
    localStorage.setItem("token", data.token);

    setUser(data.user);

    return data;
  }

  async function register(userData) {
    const data = await registerService(userData);

    localStorage.setItem("token", data.token);

    setUser(data.user);

    return data;
  }

  function logout() {
    logoutService();
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        completeLogin,
        register,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
