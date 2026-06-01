import { createContext, useContext, useMemo, useState } from "react";

import api from "../services/api";
import { deriveNoteKey } from "../utils/crypto";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [accessToken, setAccessToken] = useState(() => localStorage.getItem("accessToken"));
  const [refreshToken, setRefreshToken] = useState(() => localStorage.getItem("refreshToken"));
  const [userEmail, setUserEmail] = useState(() => localStorage.getItem("userEmail"));
  const [noteKey, setNoteKey] = useState(() => sessionStorage.getItem("noteKey"));

  function persistSession(data, email, password) {
    const key = deriveNoteKey(email, password);

    localStorage.setItem("accessToken", data.accessToken);
    localStorage.setItem("refreshToken", data.refreshToken);
    localStorage.setItem("userEmail", data.user.email);
    sessionStorage.setItem("noteKey", key);

    setAccessToken(data.accessToken);
    setRefreshToken(data.refreshToken);
    setUserEmail(data.user.email);
    setNoteKey(key);
  }

  async function login(email, password) {
    const { data } = await api.post("/login", { email, password });
    persistSession(data, email, password);
  }

  async function register(email, password) {
    const { data } = await api.post("/register", { email, password });
    persistSession(data, email, password);
  }

  async function logout() {
    try {
      const token = localStorage.getItem("refreshToken");
      if (token) {
        await api.post("/logout", { refreshToken: token });
      }
    } catch (error) {
      // Local cleanup should happen even if the server request fails.
    } finally {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("userEmail");
      sessionStorage.removeItem("noteKey");

      setAccessToken(null);
      setRefreshToken(null);
      setUserEmail(null);
      setNoteKey(null);
    }
  }

  const value = useMemo(
    () => ({
      accessToken,
      refreshToken,
      userEmail,
      noteKey,
      login,
      register,
      logout,
    }),
    [accessToken, refreshToken, userEmail, noteKey]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
