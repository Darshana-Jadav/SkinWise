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
        console.log("User set:", data.user);
      } catch (err) {
        console.error(err);
        logoutService();
      } finally {
        setLoading(false);
      }
    }

    loadUser();
  }, []);

  async function login(credentials) {
    const data = await loginService(credentials);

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
  console.log("Current user state:", user);
  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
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
