import { useState, type KeyboardEvent } from "react";
import { api } from "../../lib/api";
import { notifyAdmin } from "../utils/adminNotifications";

const RULES: [string, (v: string) => boolean][] = [
  ["8 to 64 characters", (v) => v.length >= 8 && v.length <= 64],
  ["A lowercase letter", (v) => /[a-z]/.test(v)],
  ["An uppercase letter", (v) => /[A-Z]/.test(v)],
  ["A number", (v) => /\d/.test(v)],
  ["A symbol", (v) => /[^A-Za-z0-9]/.test(v)],
];
const STRENGTH = ["Not set", "Weak", "Weak", "Fair", "Good", "Strong"];

const svg = { width: 19, height: 19, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const ShieldIcon = () => (
  <svg {...svg}><path d="M12 3 4 6v6c0 5 3.4 8 8 9 4.6-1 8-4 8-9V6z" /><path d="m9 12 2 2 4-4" /></svg>
);
const LockIcon = () => (
  <svg {...svg} width={18} height={18}><rect x="5" y="11" width="14" height="9" rx="2.5" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
);
const KeyIcon = () => (
  <svg {...svg} width={18} height={18}><circle cx="8" cy="15" r="4" /><path d="m11 12 9-9M16 7l3 3M14 9l2 2" /></svg>
);

interface FieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  onKeyDown: (event: KeyboardEvent) => void;
  autoComplete: string;
  show: boolean;
  onToggle: () => void;
  icon: "lock" | "key";
  wide?: boolean;
}

function Field({ label, value, onChange, onKeyDown, autoComplete, show, onToggle, icon, wide }: FieldProps) {
  return (
    <label className={`pw-field${wide ? " wide" : ""}`}>
      <span>{label}</span>
      <div className="pw-input">
        {icon === "key" ? <KeyIcon /> : <LockIcon />}
        <input
          type={show ? "text" : "password"}
          value={value}
          autoComplete={autoComplete}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={onKeyDown}
        />
        <button type="button" onClick={onToggle}>
          {show ? "Hide" : "Show"}
        </button>
      </div>
    </label>
  );
}

export default function ChangePasswordForm() {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const passed = RULES.filter(([, test]) => test(next)).length;
  const matches = confirm.length > 0 && next === confirm;
  const ready = Boolean(current) && passed === RULES.length && next === confirm && !busy;

  const submit = async () => {
    if (!ready) return;
    setBusy(true);
    setError("");
    try {
      await api("/auth/change-password", {
        method: "POST",
        body: JSON.stringify({ currentPassword: current, newPassword: next }),
      });
      setCurrent("");
      setNext("");
      setConfirm("");
      notifyAdmin("Password updated.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update the password");
    } finally {
      setBusy(false);
    }
  };

  // This sits inside the settings form, so Enter must not save the settings
  const onEnter = (event: KeyboardEvent) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    void submit();
  };

  const toggle = () => setShow((value) => !value);

  return (
    <>
      <div className="st-head">
        <span className="st-head-icon">
          <ShieldIcon />
        </span>
        <div>
          <h2>Password & security</h2>
          <p>Change the password you use to sign in. Other devices will be signed out.</p>
        </div>
      </div>

      <div className="pw-grid">
        <Field wide label="Current password" icon="key" value={current} onChange={setCurrent}
          onKeyDown={onEnter} autoComplete="current-password" show={show} onToggle={toggle} />
        <Field label="New password" icon="lock" value={next} onChange={setNext}
          onKeyDown={onEnter} autoComplete="new-password" show={show} onToggle={toggle} />
        <div>
          <Field label="Confirm new password" icon="lock" value={confirm} onChange={setConfirm}
            onKeyDown={onEnter} autoComplete="new-password" show={show} onToggle={toggle} />
          {confirm.length > 0 && (
            <p className={`pw-match ${matches ? "ok" : "bad"}`}>
              {matches ? "✓ Passwords match" : "Passwords don't match yet"}
            </p>
          )}
        </div>
      </div>

      <div className="pw-strength" data-level={passed}>
        <div className="pw-bars">
          {[1, 2, 3, 4].map((n) => (
            <i key={n} className={passed > 0 && Math.ceil((passed * 4) / 5) >= n ? "on" : ""} />
          ))}
        </div>
        <span>
          Strength: <b>{STRENGTH[passed]}</b>
        </span>
      </div>

      <ul className="pw-rules">
        {RULES.map(([label, test]) => (
          <li key={label} className={test(next) ? "met" : ""}>
            <span>{test(next) ? "✓" : ""}</span>
            {label}
          </li>
        ))}
      </ul>

      {error && (
        <p className="pw-error" role="alert">
          {error}
        </p>
      )}

      <button type="button" className="pw-btn" disabled={!ready} onClick={() => void submit()}>
        {busy ? <span className="lp-spin" aria-hidden="true" /> : null}
        {busy ? "Updating…" : "Update password"}
      </button>
    </>
  );
}