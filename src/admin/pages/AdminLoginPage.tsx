import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { useEffect, useRef, useState, type ClipboardEvent, type FormEvent } from "react";
import { Link, Navigate, useLocation } from "react-router";
import heroImage from "../../assets/images/hero.webp";
import logo from "../../assets/images/logo.png";
import { api } from "../../lib/api";
import { useAdminAuth } from "../hooks/useAdminAuth";
import "../styles/admin.css";
import { ADMIN_RESET_PATH } from "../../config/adminPaths";

interface LoginLocationState {
  from?: string;
}

const EMPTY = ["", "", "", "", "", ""];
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
  const [step, setStep] = useState<"password" | "code">("password");
  const [challenge, setChallenge] = useState("");
  const [sentTo, setSentTo] = useState("");
  const [digits, setDigits] = useState(EMPTY);
  const [now, setNow] = useState(Date.now());
  const [expiresAt, setExpiresAt] = useState(0);
  const [resendAt, setResendAt] = useState(0);
  const [error, setError] = useState("");
  const [shaking, setShaking] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const boxes = useRef<(HTMLInputElement | null)[]>([]);
  const { isAuthenticated, login } = useAdminAuth();
  const location = useLocation();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (step !== "code") return;
    const id = window.setInterval(() => setNow(Date.now()), 500);
    return () => window.clearInterval(id);
  }, [step]);

  const shake = () => {
    setShaking(true);
    window.setTimeout(() => setShaking(false), 450);
  };

  const finish = () => {
    login();
    const state = location.state as LoginLocationState | null;
    window.location.assign(state?.from ?? "/admin/dashboard");
  };

  const requestCode = async () => {
    setError("");
    setSubmitting(true);
    try {
      const data = await api("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password, remember }),
      });
      if (data.step === "verify") {
        setChallenge(data.challenge);
        setSentTo(data.sentTo);
        setDigits(EMPTY);
        setNow(Date.now());
        setExpiresAt(Date.now() + 5 * 60_000);
        setResendAt(Date.now() + 30_000);
        setStep("code");
        setSubmitting(false);
      } else {
        finish();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign in failed");
      shake();
      setSubmitting(false);
    }
  };

  const verify = async () => {
    setError("");
    setSubmitting(true);
    try {
      await api("/auth/login/verify", {
        method: "POST",
        body: JSON.stringify({ challenge, code: digits.join("") }),
      });
      finish();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Wrong or expired code");
      setDigits(EMPTY);
      shake();
      boxes.current[0]?.focus();
      setSubmitting(false);
    }
  };

  // Submit automatically once all six digits are entered
  useEffect(() => {
    if (step === "code" && !submitting && digits.every(Boolean)) void verify();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [digits]);

  const setDigit = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    setDigits((current) => current.map((d, i) => (i === index ? digit : d)));
    if (digit) boxes.current[index + 1]?.focus();
  };

  const paste = (event: ClipboardEvent) => {
    event.preventDefault();
    const text = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    setDigits(EMPTY.map((_, i) => text[i] ?? ""));
    boxes.current[Math.min(text.length, 5)]?.focus();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    if (step === "password") void requestCode();
    else void verify();
  };

  if (isAuthenticated) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const secondsLeft = Math.max(0, Math.ceil((expiresAt - now) / 1000));
  const resendIn = Math.max(0, Math.ceil((resendAt - now) / 1000));
  const time = `${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, "0")}`;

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
        <div className="rp-card">
          <AnimatePresence mode="wait">
            {step === "password" ? (
              <motion.div
                key="password"
                variants={container}
                initial={reduced ? "show" : "hidden"}
                animate="show"
                exit={{ opacity: 0, x: -24, transition: { duration: 0.2 } }}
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
                    <Link to={ADMIN_RESET_PATH}>Forgot password?</Link>
                  </motion.div>

                  {error && (
                    <p className="rp-error" role="alert">
                      {error}
                    </p>
                  )}

                  <motion.div variants={item}>
                    <button className="rp-btn" type="submit" disabled={submitting || !email || !password}>
                      {submitting ? <span className="lp-spin" aria-hidden="true" /> : null}
                      {submitting ? "Signing in…" : "Continue"}
                    </button>
                  </motion.div>
                </form>

                <motion.p className="lp-foot" variants={item}>
                  <Link to="/">← Back to website</Link>
                  <span>© {new Date().getFullYear()} Aadharshila Construction</span>
                </motion.p>
              </motion.div>
            ) : (
              <motion.div
                key="code"
                initial={reduced ? false : { opacity: 0, x: 28 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.32, ease: "easeOut" }}
              >
                <form onSubmit={handleSubmit}>
                  <img className="rp-logo" src={logo} alt="Aadharshila" />
                  <h1>Check your email</h1>
                  <p className="rp-sub">
                    We sent a 6-digit sign-in code to <strong>{sentTo}</strong>.
                  </p>

                  <div className={`rp-otp${shaking ? " shake" : ""}`} onPaste={paste}>
                    {digits.map((digit, i) => (
                      <motion.input
                        key={i}
                        ref={(el) => {
                          boxes.current[i] = el;
                        }}
                        className={digit ? "filled" : ""}
                        value={digit}
                        aria-label={`Digit ${i + 1}`}
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        autoFocus={i === 0}
                        disabled={submitting}
                        initial={reduced ? false : { opacity: 0, y: 14, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ delay: 0.08 + i * 0.06, duration: 0.35 }}
                        onChange={(e) => setDigit(i, e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Backspace" && !digit) boxes.current[i - 1]?.focus();
                        }}
                      />
                    ))}
                  </div>

                  <p className="rp-timer" role="timer">
                    {secondsLeft > 0 ? (
                      <>
                        Code expires in <strong>{time}</strong>
                      </>
                    ) : (
                      "Code expired. Request a new one."
                    )}
                  </p>

                  {error && (
                    <p className="rp-error" role="alert">
                      {error}
                    </p>
                  )}

                  <button
                    className="rp-btn"
                    type="submit"
                    disabled={submitting || secondsLeft === 0 || digits.some((d) => !d)}
                  >
                    {submitting ? <span className="lp-spin" aria-hidden="true" /> : null}
                    {submitting ? "Verifying…" : "Verify and sign in"}
                  </button>

                  <p className="rp-resend">
                    Didn't receive it?{" "}
                    <button
                      type="button"
                      className="rp-text-btn strong"
                      disabled={submitting || resendIn > 0}
                      onClick={() => void requestCode()}
                    >
                      {resendIn > 0 ? `Resend in ${resendIn}s` : "Resend code"}
                    </button>
                  </p>
                  <p className="rp-back">
                    <button
                      type="button"
                      className="rp-text-btn"
                      onClick={() => {
                        setStep("password");
                        setDigits(EMPTY);
                        setError("");
                      }}
                    >
                      ← Use a different account
                    </button>
                  </p>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </main>
  );
}