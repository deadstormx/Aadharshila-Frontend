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

export default function ChangePasswordForm() {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const ready = Boolean(current) && RULES.every(([, test]) => test(next)) && next === confirm && !busy;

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

  return (
    <>
      <div className="admin-settings-intro">
        <span>SC</span>
        <div>
          <h2>Password & security</h2>
          <p>Change the password you use to sign in. Other devices will be signed out.</p>
        </div>
      </div>

      <div className="admin-form-grid">
        <label className="admin-field span-2">
          <span>Current password</span>
          <input type="password" autoComplete="current-password" value={current}
            onChange={(e) => setCurrent(e.target.value)} onKeyDown={onEnter} />
        </label>
        <label className="admin-field">
          <span>New password</span>
          <input type="password" autoComplete="new-password" value={next}
            onChange={(e) => setNext(e.target.value)} onKeyDown={onEnter} />
        </label>
        <label className="admin-field">
          <span>Confirm new password</span>
          <input type="password" autoComplete="new-password" value={confirm}
            onChange={(e) => setConfirm(e.target.value)} onKeyDown={onEnter} />
        </label>
      </div>

      <ul className="password-rules">
        {RULES.map(([label, test]) => (
          <li key={label} className={test(next) ? "met" : ""}>
            {test(next) ? "✓" : "○"} {label}
          </li>
        ))}
      </ul>

      {confirm && next !== confirm && <p className="admin-form-error">Passwords don't match</p>}
      {error && <p className="admin-form-error" role="alert">{error}</p>}

      <button type="button" className="admin-button primary" disabled={!ready} onClick={() => void submit()}>
        {busy ? "Updating…" : "Update password"}
      </button>
    </>
  );
}