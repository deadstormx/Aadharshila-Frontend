import { motion, useReducedMotion, type Variants } from "framer-motion";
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

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const MailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" {...stroke}><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 8 8 6 8-6" /></svg>
);
const LockIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" {...stroke}><rect x="5" y="11" width="14" height="9" rx="2.5" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
);

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [shaking, setShaking] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { isAuthenticated, login } = useAdminAuth();
  const location = useLocation();
  const reduced = useReducedMotion();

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
      setShaking(true);
      window.setTimeout(() => setShaking(false), 450);
      setSubmitting(false);
    }
  };

  return (
    <main className="rp">
      <aside className="rp-visual">
        <motion.img
          src={heroImage}
          alt=""
          animate={reduced ? undefined : { scale: [1, 1.09] }}
          transition={{ duration: 22, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        />
        <div className="rp-shade" />
        <div className="rp-brand">
          <img src={logo} alt="Aadharshila Construction" />
        </div>
        <motion.div
          className="rp-copy"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          <span>PRIVATE WORKSPACE</span>
          <h2>Build with clarity. Manage with care.</h2>
        </motion.div>
      </aside>

      <section className="rp-panel">
        <motion.div
          className="rp-card"
          variants={container}
          initial={reduced ? "show" : "hidden"}
          animate="show"
        >
          <motion.img className="rp-logo" src={logo} alt="Aadharshila" variants={item} />

          <motion.h1 variants={item}>Welcome back</motion.h1>
          <motion.p className="rp-sub" variants={item}>
            Sign in to manage your website content.
          </motion.p>

          <form onSubmit={handleSubmit} className={shaking ? "lp-shake" : ""}>
            <motion.label className="rp-field" variants={item}>
              <MailIcon />
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                autoFocus
                required
              />
            </motion.label>

            <motion.label className="rp-field" variants={item}>
              <LockIcon />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
              />
              <button type="button" className="rp-text-btn" onClick={() => setShowPassword((value) => !value)}>
                {showPassword ? "Hide" : "Show"}
              </button>
            </motion.label>

            <motion.div className="lp-options" variants={item}>
              <label className="lp-check">
                <input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} />
                Remember me
              </label>
              <Link to="/admin/reset-password">Forgot password?</Link>
            </motion.div>

            {error && (
              <p className="rp-error" role="alert">
                {error}
              </p>
            )}

            <motion.div variants={item}>
              <button className="rp-btn" type="submit" disabled={submitting || !email || !password}>
                {submitting ? <span className="lp-spin" aria-hidden="true" /> : null}
                {submitting ? "Signing in…" : "Sign in"}
              </button>
            </motion.div>
          </form>

          <motion.p className="lp-foot" variants={item}>
            <Link to="/">← Back to website</Link>
            <span>© {new Date().getFullYear()} Aadharshila Construction</span>
          </motion.p>
        </motion.div>
      </section>
    </main>
  );
}