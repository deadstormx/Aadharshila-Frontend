import { useEffect, useRef, useState, type ClipboardEvent, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { api } from "../../lib/api";
import "../styles/admin.css";

const RULES: [string, (v: string) => boolean][] = [
  ["8 to 64 characters", (v) => v.length >= 8 && v.length <= 64],
  ["A lowercase letter", (v) => /[a-z]/.test(v)],
  ["An uppercase letter", (v) => /[A-Z]/.test(v)],
  ["A number", (v) => /\d/.test(v)],
  ["A symbol", (v) => /[^A-Za-z0-9]/.test(v)],
];
const EMPTY = ["", "", "", "", "", ""];

export default function AdminResetPasswordPage() {
  const [step, setStep] = useState<"email" | "otp" | "password">("email");
  const [email, setEmail] = useState("");
  const [digits, setDigits] = useState(EMPTY);
  const [seconds, setSeconds] = useState(0);
  const [expiresAt, setExpiresAt] = useState(0);
  const [resetToken, setResetToken] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const boxes = useRef<(HTMLInputElement | null)[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!expiresAt) return;
    const tick = () => setSeconds(Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000)));
    tick();
    const id = window.setInterval(tick, 500);
    return () => window.clearInterval(id);
  }, [expiresAt]);

  const post = (path: string, body: object) =>
    api(`/auth/${path}`, { method: "POST", body: JSON.stringify(body) });

  const run = async (task: () => Promise<void>) => {
    setBusy(true);
    setError("");
    try {
      await task();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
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
      return void run(async () => {
        const data = await post("verify-otp", { code: digits.join("") });
        setResetToken(data.resetToken);
        setStep("password");
      });
    }

    if (password !== confirm) return setError("Passwords don't match");
    void run(async () => {
      await post("reset-password", { resetToken, password });
      window.localStorage.removeItem("aadharshila-demo-admin-auth");
      navigate("/admin/login", { replace: true });
    });
  };

  const time = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
  const blocked =
    busy ||
    (step === "otp" && (seconds === 0 || digits.join("").length < 6)) ||
    (step === "password" && !RULES.every(([, test]) => test(password)));

  return (
    <main className="admin-login" style={{ display: "grid", placeItems: "center" }}>
      <div className="admin-login-form-wrap">
        <h2>{{ email: "Forgot password", otp: "Enter your code", password: "New password" }[step]}</h2>
        <form onSubmit={submit}>
          {step === "email" && (
            <label className="admin-field">
              <span>Admin email</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </label>
          )}

          {step === "otp" && (
            <>
              <div className="otp-row" onPaste={paste}>
                {digits.map((digit, i) => (
                  <input
                    key={i}
                    ref={(el) => { boxes.current[i] = el; }}
                    value={digit}
                    aria-label={`Digit ${i + 1}`}
                    inputMode="numeric"
                    autoFocus={i === 0}
                    onChange={(e) => setDigit(i, e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Backspace" && !digit) boxes.current[i - 1]?.focus();
                    }}
                  />
                ))}
              </div>
              <p role="timer">{seconds > 0 ? `Code expires in ${time}` : "Code expired"}</p>
              <button type="button" disabled={busy || seconds > 0} onClick={() => void sendCode()}>
                Resend code
              </button>
            </>
          )}

          {step === "password" && (
            <>
              <label className="admin-field">
                <span>New password</span>
                <input type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </label>
              <label className="admin-field">
                <span>Confirm password</span>
                <input type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
              </label>
              <ul className="password-rules">
                {RULES.map(([label, test]) => (
                  <li key={label} className={test(password) ? "met" : ""}>
                    {test(password) ? "✓" : "○"} {label}
                  </li>
                ))}
              </ul>
            </>
          )}

          {error && <p className="admin-form-error" role="alert">{error}</p>}
          <button className="admin-login-submit" type="submit" disabled={blocked}>
            {busy ? "Please wait…" : { email: "Send code", otp: "Verify code", password: "Change password" }[step]}
          </button>
        </form>
        <p><Link to="/admin/login">← Back to sign in</Link></p>
      </div>
    </main>
  );
}