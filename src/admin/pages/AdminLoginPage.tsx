import { motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import { Link, Navigate, useLocation } from "react-router"; 
import heroImage from "../../assets/images/hero.webp";
import logo from "../../assets/images/logo.png";
import { api } from "../../lib/api";
import { useAdminAuth } from "../hooks/useAdminAuth";
import "../styles/admin.css";

interface LoginLocationState {
  from?: string;
}

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { isAuthenticated, login } = useAdminAuth();
  const location = useLocation();

  if (isAuthenticated) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await api("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password, remember }),
      });
      login();
      const state = location.state as LoginLocationState | null;
      window.location.assign(state?.from ?? "/admin/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign in failed");
      setSubmitting(false);
    }
  };

  return (
    <main className="admin-login">
      <div className="admin-login-visual">
        <img src={heroImage} alt="Aadharshila hillside project" />
        <div />
        <section>
          <span>PRIVATE WORKSPACE</span>
          <h1>
            Build with clarity.
            <br />
            <em>Manage with care.</em>
          </h1>
          <p>The Aadharshila content management workspace.</p>
        </section>
      </div>

      <motion.section
        className="admin-login-panel"
        initial={{ opacity: 0, x: 18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div className="admin-login-brand">
          <span>
            <img
              src={logo}
              alt=""
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </span>
          <div>
            <strong>AADHARSHILA</strong>
            <small>CONSTRUCTION ADMIN</small>
          </div>
        </div>

        <div className="admin-login-form-wrap">
          <span className="admin-kicker">WELCOME BACK</span>
          <h2>Sign in to your workspace</h2>
          <p>Enter your admin email and password.</p>

          <form onSubmit={handleSubmit}>
            <label className="admin-field">
              <span>Email address</span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
              />
            </label>

            <label className="admin-field">
              <span>Password</span>
              <div className="admin-password">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  required
                />
                <button type="button" onClick={() => setShowPassword((value) => !value)}>
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </label>

            <div className="admin-login-options">
              <label>
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(event) => setRemember(event.target.checked)}
                />
                Remember me
              </label>
              <Link to="/admin/reset-password">Forgot password?</Link>
            </div>

            {error && <p className="admin-form-error">{error}</p>}

            <button className="admin-login-submit" type="submit" disabled={submitting}>
              {submitting ? "Signing in…" : "Sign in to dashboard"}{" "}
              <span>{submitting ? "—" : "→"}</span>
            </button>
          </form>
        </div>

        <small className="admin-login-foot">
          © {new Date().getFullYear()} Aadharshila Construction
        </small>
      </motion.section>
    </main>
  );
}