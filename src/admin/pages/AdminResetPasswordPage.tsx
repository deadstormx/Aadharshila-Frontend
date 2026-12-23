import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ClipboardEvent, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import heroImage from "../../assets/images/hero.webp";
import logo from "../../assets/images/logo.png";
import { api } from "../../lib/api";
import "../styles/admin.css";
import {ADMIN_LOGIN_PATH} from "../../config/adminPaths";
import { useNoIndex } from "../hooks/useNoIndex";

type Step = "email" | "otp" | "password" | "done";

const RULES: [string, (v: string) => boolean][] = [
  ["8 to 64 characters", (v) => v.length >= 8 && v.length <= 64],
  ["A lowercase letter", (v) => /[a-z]/.test(v)],
  ["An uppercase letter", (v) => /[A-Z]/.test(v)],
  ["A number", (v) => /\d/.test(v)],
  ["A symbol", (v) => /[^A-Za-z0-9]/.test(v)],
];
const EMPTY = ["", "", "", "", "", ""];
const STEPS: Step[] = ["email", "otp", "password"];
const STRENGTH = ["", "Weak", "Weak", "Fair", "Good", "Strong"];

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const MailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" {...stroke}><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 8 8 6 8-6" /></svg>
);
const LockIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" {...stroke}><rect x="5" y="11" width="14" height="9" rx="2.5" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
);

export default function AdminResetPasswordPage() {
    useNoIndex();
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [digits, setDigits] = useState(EMPTY);
  const [seconds, setSeconds] = useState(0);
  const [expiresAt, setExpiresAt] = useState(0);
  const [resetToken, setResetToken] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [shaking, setShaking] = useState(false);
  const [busy, setBusy] = useState(false);
  const boxes = useRef<(HTMLInputElement | null)[]>([]);
  const navigate = useNavigate();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!expiresAt) return;
    const tick = () => setSeconds(Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000)));
    tick();
    const id = window.setInterval(tick, 500);
    return () => window.clearInterval(id);
  }, [expiresAt]);

  useEffect(() => {
    if (step !== "done") return;
    const id = window.setTimeout(() => {
      window.localStorage.removeItem("aadharshila-demo-admin-auth");
      navigate(ADMIN_LOGIN_PATH, { replace: true });
    }, 2400);
    return () => window.clearTimeout(id);
  }, [step, navigate]);

  const post = (path: string, body: object) =>
    api(`/auth/${path}`, { method: "POST", body: JSON.stringify(body) });

  const run = async (task: () => Promise<void>, onError?: () => void) => {
    setBusy(true);
    setError("");
    try {
      await task();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setShaking(true);
      window.setTimeout(() => setShaking(false), 450);
      onError?.();
    } finally {
      setBusy(false);
    }
  };

  const sendCode = () =>
    run(async () => {
      await post("forgot-password", { email });
      setDigits(EMPTY);
      setSeconds(120);
      setExpiresAt(Date.now() + 120_000);
      setStep("otp");
    });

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

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step === "email") return void sendCode();

    if (step === "otp") {
      return void run(
        async () => {
          const data = await post("verify-otp", { code: digits.join("") });
          setResetToken(data.resetToken);
          setStep("password");
        },
        () => {
          setDigits(EMPTY);
          boxes.current[0]?.focus();
        },
      );
    }

    if (password !== confirm) {
      setError("Passwords don't match");
      return;
    }
    void run(async () => {
      await post("reset-password", { resetToken, password });
      setStep("done");
    });
  };

  const passed = RULES.filter(([, test]) => test(password)).length;
  const time = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
  const maskedEmail = email.replace(/^(.{2}).*(@.*)$/, "$1•••$2");
  const blocked =
    busy ||
    (step === "otp" && (seconds === 0 || digits.join("").length < 6)) ||
    (step === "password" && (passed < RULES.length || password !== confirm));

  const slide = reduced
    ? {}
    : { initial: { opacity: 0, x: 28 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -28 } };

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
          <span>AADHARSHILA CONSTRUCTION</span>
          <h2>Secure access to your workspace.</h2>
        </motion.div>
      </aside>

      <section className="rp-panel">
        <div className="rp-card">
          {step !== "done" && (
            <div className="rp-progress" aria-hidden="true">
              {STEPS.map((item, index) => (
                <i key={item}>
                  <motion.b
                    initial={false}
                    animate={{ width: index <= STEPS.indexOf(step) ? "100%" : "0%" }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  />
                </i>
              ))}
            </div>
          )}

          <AnimatePresence mode="wait">
            <motion.div key={step} {...slide} transition={{ duration: 0.32, ease: "easeOut" }}>
              {step === "done" ? (
                <div className="rp-done">
                  <svg viewBox="0 0 52 52" width="84" height="84">
                    <motion.circle cx="26" cy="26" r="23" fill="none" stroke="#b18a62" strokeWidth="2"
                      initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7 }} />
                    <motion.path d="m15 27 8 8 14-16" fill="none" stroke="#b18a62" strokeWidth="3"
                      strokeLinecap="round" strokeLinejoin="round"
                      initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.55, duration: 0.5 }} />
                  </svg>
                  <h1>Password changed</h1>
                  <p className="rp-sub">Taking you to sign in…</p>
                </div>
              ) : (
                <form onSubmit={submit} noValidate>
                  <img className="rp-logo" src={logo} alt="Aadharshila" />

                  {step === "email" && (
                    <>
                      <h1>Forgot password?</h1>
                      <p className="rp-sub">Enter your admin email and we'll send you a 6-digit code.</p>
                      <label className="rp-field">
                        <MailIcon />
                        <input type="email" placeholder="Enter email" value={email} autoFocus required
                          autoComplete="email" onChange={(e) => setEmail(e.target.value)} />
                      </label>
                    </>
                  )}

                  {step === "otp" && (
                    <>
                      <h1>Enter verification code</h1>
                      <p className="rp-sub">
                        We sent a 6-digit code to <strong>{maskedEmail}</strong>.{" "}
                        <button type="button" className="rp-text-btn" onClick={() => { setStep("email"); setError(""); }}>
                          Change email
                        </button>
                      </p>
                      <div className={`rp-otp${shaking ? " shake" : ""}`} onPaste={paste}>
                        {digits.map((digit, i) => (
                          <motion.input
                            key={i}
                            ref={(el) => { boxes.current[i] = el; }}
                            className={digit ? "filled" : ""}
                            value={digit}
                            aria-label={`Digit ${i + 1}`}
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            autoFocus={i === 0}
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
                        {seconds > 0 ? <>Code expires in <strong>{time}</strong></> : "Code expired"}
                      </p>
                    </>
                  )}

                  {step === "password" && (
                    <>
                      <h1>Create a new password</h1>
                      <p className="rp-sub">Choose something strong that you haven't used before.</p>
                      <label className="rp-field">
                        <LockIcon />
                        <input type={show ? "text" : "password"} placeholder="New password" value={password}
                          autoFocus autoComplete="new-password" onChange={(e) => setPassword(e.target.value)} />
                        <button type="button" className="rp-text-btn" onClick={() => setShow((v) => !v)}>
                          {show ? "Hide" : "Show"}
                        </button>
                      </label>
                      <label className="rp-field">
                        <LockIcon />
                        <input type={show ? "text" : "password"} placeholder="Confirm password" value={confirm}
                          autoComplete="new-password" onChange={(e) => setConfirm(e.target.value)} />
                      </label>

                      <div className="rp-meter" data-level={passed}>
                        {[1, 2, 3, 4].map((n) => (
                          <i key={n} className={passed > 0 && Math.ceil((passed * 4) / 5) >= n ? "on" : ""} />
                        ))}
                        <span>{STRENGTH[passed]}</span>
                      </div>
                      <ul className="rp-rules">
                        {RULES.map(([label, test]) => (
                          <motion.li key={label} className={test(password) ? "met" : ""}
                            animate={test(password) ? { x: [0, 4, 0] } : {}} transition={{ duration: 0.25 }}>
                            <span>{test(password) ? "✓" : ""}</span>
                            {label}
                          </motion.li>
                        ))}
                      </ul>
                    </>
                  )}

                  {error && <p className="rp-error" role="alert">{error}</p>}

                  <button className="rp-btn" type="submit" disabled={blocked}>
                    {busy
                      ? "Please wait…"
                      : { email: "Continue", otp: "Verify code", password: "Change password" }[step]}
                  </button>

                  {step === "otp" && (
                    <p className="rp-resend">
                      Didn't receive it?{" "}
                      <button type="button" className="rp-text-btn strong" disabled={busy || seconds > 90}
                        onClick={() => void sendCode()}>
                        Resend code
                      </button>
                    </p>
                  )}

                  <p className="rp-back">
                  Don't want to change password? <Link to={ADMIN_LOGIN_PATH}>Sign in</Link>
                  </p>
                </form>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </main>
  );
}