import { useState } from "react";

import Alert from "../components/Alert.jsx";
import NotesPanel from "../components/NotesPanel.jsx";
import { useAuth } from "../context/AuthContext.jsx";

function AuthPage() {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();

  const isLogin = mode === "login";

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await register(email, password);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="app-stage">
      <section className="auth-preview-layout" aria-label="Secure notes app">
        <div className="auth-card">
          <h1>Secure Notes</h1>

          <div className="tab-switcher" role="tablist" aria-label="Authentication mode">
            <button
              type="button"
              onClick={() => setMode("login")}
              className={isLogin ? "active" : ""}
              aria-selected={isLogin}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setMode("register")}
              className={!isLogin ? "active" : ""}
              aria-selected={!isLogin}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <Alert>{error}</Alert>

            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              autoComplete={isLogin ? "current-password" : "new-password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              minLength={6}
            />

            <button type="submit" disabled={loading} className="auth-primary-btn">
              {loading ? "Please wait..." : isLogin ? "Login" : "Register"}
            </button>
          </form>

          <button type="button" className="forgot-btn">
            Forgot password?
          </button>
        </div>

        <NotesPanel preview />
      </section>
    </main>
  );
}

export default AuthPage;
