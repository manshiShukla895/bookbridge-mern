import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../api/client";

const AUTH_STORAGE_KEY = "bookbridge_auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    const storedAuth = localStorage.getItem(AUTH_STORAGE_KEY);
    return storedAuth ? JSON.parse(storedAuth) : { token: "", user: null };
  });

  useEffect(() => {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(auth));
  }, [auth]);

  const register = async (formData) => {
    const { data } = await api.post("/auth/register", formData);
    setAuth(data);
    return data;
  };

  const login = async (credentials) => {
    const { data } = await api.post("/auth/login", credentials);
    setAuth(data);
    return data;
  };

  const logout = () => {
    setAuth({ token: "", user: null });
    localStorage.removeItem(AUTH_STORAGE_KEY);
  };

  const value = useMemo(
    () => ({
      auth,
      user: auth.user,
      token: auth.token,
      isAuthenticated: Boolean(auth.token),
      register,
      login,
      logout
    }),
    [auth]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
