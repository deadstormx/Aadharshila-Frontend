import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import logo from "../../assets/images/logo.png";
import { useCompanySettingsData } from "../../hooks/useCmsData";
import ChangePasswordForm from "../components/ChangePasswordForm";
import type { CompanySettings } from "../types/admin.types";
import { notifyAdmin } from "../utils/adminNotifications";
import { api } from "../../lib/api";
import {ADMIN_LOGIN_PATH} from "../../config/adminPaths";

type TabKey = "Company" | "Contact" | "Social" | "Achievements" | "Metadata" | "Admin profile" | "Security";

const ICONS: Record<string, ReactNode> = {
  building: (<><path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" /><path d="M16 9h2a2 2 0 0 1 2 2v10" /><path d="M3 21h18M8 7h4M8 11h4M8 15h4" /></>),
  phone: (<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />),
  share: (<><circle cx="6" cy="12" r="3" /><circle cx="18" cy="6" r="3" /><circle cx="18" cy="18" r="3" /><path d="m8.6 10.6 6.8-3.2M8.6 13.4l6.8 3.2" /></>),
  trophy: (<><path d="M8 4h8v5a4 4 0 0 1-8 0z" /><path d="M8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 13v4M8 21h8M9 17h6" /></>),
  search: (<><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>),
  user: (<><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>),
  lock: (<><rect x="5" y="11" width="14" height="9" rx="2.5" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>),
};

const Icon = ({ name }: { name: string }) => (
  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {ICONS[name]}
  </svg>
);

const TABS: { key: TabKey; label: string; icon: string; title: string; text: string }[] = [
  { key: "Company", label: "Company", icon: "building", title: "Company information", text: "Your business identity, used across the website and emails." },
  { key: "Contact", label: "Contact", icon: "phone", title: "Contact details", text: "Shown in the footer, on the contact page and in the WhatsApp button." },
  { key: "Social", label: "Social links", icon: "share", title: "Social media", text: "Links shown in the website footer and in customer emails." },
  { key: "Achievements", label: "Achievements", icon: "trophy", title: "Achievements", text: "Numbers that count up on the homepage. Only add figures that are true." },
  { key: "Metadata", label: "SEO & search", icon: "search", title: "Search appearance", text: "How your website looks in Google results and link previews." },
  { key: "Admin profile", label: "Admin profile", icon: "user", title: "Admin profile", text: "The name shown in the top bar and dashboard greeting." },
  { key: "Security", label: "Password", icon: "lock", title: "Password", text: "" },
];

const PRESETS = ["Projects completed", "Happy clients", "Years of experience", "Team members"];
const badUrl = (value: string) => Boolean(value) && !/^https?:\/\//i.test(value.trim());

function Meter({ value, min, max }: { value: number; min: number; max: number }) {
  const state = value === 0 ? "" : value > max ? "bad" : value >= min ? "good" : "warn";
  return (
    <div className={`st-meter ${state}`}>
      <i style={{ width: `${Math.min(100, (value / max) * 100)}%` }} />
      <span>
        {value} / {max}
      </span>
    </div>
  );
}

export default function AdminSettingsPage() {
  const [settings, setSettings] = useCompanySettingsData();
  const [draft, setDraft] = useState<CompanySettings>(settings);
  const [tab, setTab] = useState<TabKey>("Company");

  useEffect(() => {
    setDraft(settings);
  }, [settings]);

  const dirty = JSON.stringify(draft) !== JSON.stringify(settings);
  const current = TABS.find((item) => item.key === tab)!;

  const update = <K extends keyof CompanySettings>(key: K, value: CompanySettings[K]) =>
    setDraft((state) => ({ ...state, [key]: value }));

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!dirty) return;
    setSettings(draft);
    notifyAdmin("Settings saved.");
  };

   const initials =
    (draft.adminName || "Admin").split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();

  const signOutEverywhere = async () => {
    if (!window.confirm("Sign out of every device, including this one?")) return;
    await api("/auth/logout-all", { method: "POST" });
    window.localStorage.removeItem("aadharshila-demo-admin-auth");
    window.location.assign(ADMIN_LOGIN_PATH);
  };

   const pickPhoto = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      notifyAdmin("Please choose an image file.", "warning");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      notifyAdmin("Please choose a photo under 8 MB.", "warning");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") update("adminPhoto", reader.result);
    };
    reader.readAsDataURL(file);
  };
  
  return (
    <div className="admin-page">
      <div className="admin-page-heading compact">
        <div>
          <span className="admin-kicker">WORKSPACE CONFIGURATION</span>
          <h1>Settings</h1>
          <p>Manage your company details, website appearance and account.</p>
        </div>
      </div>

      <div className="st">
        <nav className="st-nav" aria-label="Settings sections">
          {TABS.map((item) => (
            <button key={item.key} type="button" className={tab === item.key ? "active" : ""} onClick={() => setTab(item.key)}>
              {tab === item.key && (
                <motion.i layoutId="st-pill" className="st-pill" transition={{ type: "spring", stiffness: 420, damping: 36 }} />
              )}
              <span className="st-nav-icon">
                <Icon name={item.icon} />
              </span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <form className="st-panel" onSubmit={save}>
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              {tab !== "Security" && (
                <div className="st-head">
                  <span className="st-head-icon">
                    <Icon name={current.icon} />
                  </span>
                  <div>
                    <h2>{current.title}</h2>
                    <p>{current.text}</p>
                  </div>
                </div>
              )}

              {tab === "Company" && (
                <>
                  <div className="st-brand-card">
                    <span className="st-brand-logo">
                      <img src={logo} alt="" />
                    </span>
                    <div>
                      <small>HOW YOUR BRAND APPEARS</small>
                      <strong>{draft.companyName || "Company name"}</strong>
                      <span>{draft.tagline || "Your tagline"}</span>
                    </div>
                  </div>
                  <div className="admin-form-grid">
                    <label className="admin-field">
                      <span>Company name</span>
                      <input value={draft.companyName} onChange={(e) => update("companyName", e.target.value)} />
                    </label>
                    <label className="admin-field">
                      <span>Registration number</span>
                      <input value={draft.registration} placeholder="Optional" onChange={(e) => update("registration", e.target.value)} />
                    </label>
                    <label className="admin-field span-2">
                      <span>Tagline</span>
                      <input value={draft.tagline} onChange={(e) => update("tagline", e.target.value)} />
                    </label>
                  </div>
                </>
              )}

              {tab === "Contact" && (
                <div className="admin-form-grid">
                  <label className="admin-field">
                    <span>Phone</span>
                    <input value={draft.phone} placeholder="98XXXXXXXX" onChange={(e) => update("phone", e.target.value)} />
                    <small>Also used for the WhatsApp button.</small>
                  </label>
                  <label className="admin-field">
                    <span>Email</span>
                    <input type="email" value={draft.email} placeholder="hello@company.com" onChange={(e) => update("email", e.target.value)} />
                    <small>Shown to visitors and included in customer emails.</small>
                  </label>
                  <label className="admin-field span-2">
                    <span>Office address</span>
                    <textarea rows={3} value={draft.address} placeholder="Imadol, Lalitpur, Nepal" onChange={(e) => update("address", e.target.value)} />
                    <small>The contact page map uses this address when no map link is set.</small>
                  </label>
                </div>
              )}

              {tab === "Social" && (
                <>
                  <div className="admin-form-grid">
                    <label className="admin-field">
                      <span>Instagram</span>
                      <input value={draft.instagram} placeholder="https://instagram.com/..." onChange={(e) => update("instagram", e.target.value)} />
                      {badUrl(draft.instagram) && <small className="error">Start the link with https://</small>}
                    </label>
                    <label className="admin-field">
                      <span>Facebook</span>
                      <input value={draft.facebook} placeholder="https://facebook.com/..." onChange={(e) => update("facebook", e.target.value)} />
                      {badUrl(draft.facebook) && <small className="error">Start the link with https://</small>}
                    </label>
                  </div>

                  <h3 className="st-sub">More links</h3>
                  {(draft.extraLinks ?? []).map((link) => {
                    const change = (patch: Partial<typeof link>) =>
                      update("extraLinks", (draft.extraLinks ?? []).map((l) => (l.id === link.id ? { ...l, ...patch } : l)));
                    return (
                      <div className="st-link-row" key={link.id}>
                        <label className="admin-field">
                          <span>Name</span>
                          <input value={link.label} placeholder="TikTok" onChange={(e) => change({ label: e.target.value })} />
                        </label>
                        <label className="admin-field">
                          <span>Link</span>
                          <input value={link.url} placeholder="https://..." onChange={(e) => change({ url: e.target.value })} />
                          {badUrl(link.url) && <small className="error">Start the link with https://</small>}
                        </label>
                        <button type="button" className="st-remove" aria-label="Remove link" onClick={() => update("extraLinks", (draft.extraLinks ?? []).filter((l) => l.id !== link.id))}>
                          ×
                        </button>
                      </div>
                    );
                  })}
                  <button type="button" className="st-add" onClick={() => update("extraLinks", [...(draft.extraLinks ?? []), { id: crypto.randomUUID(), label: "", url: "" }])}>
                    + Add link
                  </button>
                </>
              )}

              {tab === "Achievements" && (
                <>
                  <div className="ach-grid">
                    {(draft.achievements ?? []).map((item) => {
                      const change = (patch: Partial<typeof item>) =>
                        update("achievements", (draft.achievements ?? []).map((a) => (a.id === item.id ? { ...a, ...patch } : a)));
                      return (
                        <div className="ach-card" key={item.id}>
                          <button type="button" className="ach-remove" aria-label="Remove achievement" onClick={() => update("achievements", (draft.achievements ?? []).filter((a) => a.id !== item.id))}>
                            ×
                          </button>
                          <div className="ach-preview">
                            {item.value.toLocaleString()}
                            {item.suffix}
                            <small>{item.label || "Add a label"}</small>
                          </div>
                          <div className="ach-row">
                            <label className="admin-field">
                              <span>Number</span>
                              <input type="number" min={0} value={item.value} onChange={(e) => change({ value: Number(e.target.value) })} />
                            </label>
                            <label className="admin-field">
                              <span>Suffix</span>
                              <input value={item.suffix} placeholder="+" maxLength={3} onChange={(e) => change({ suffix: e.target.value })} />
                            </label>
                          </div>
                          <label className="admin-field">
                            <span>Label</span>
                            <input value={item.label} placeholder="Projects completed" onChange={(e) => change({ label: e.target.value })} />
                          </label>
                        </div>
                      );
                    })}
                  </div>
                  <div className="ach-presets">
                    <span>Quick add:</span>
                    {PRESETS.map((label) => (
                      <button key={label} type="button" onClick={() => update("achievements", [...(draft.achievements ?? []), { id: crypto.randomUUID(), value: 0, suffix: "+", label }])}>
                        + {label}
                      </button>
                    ))}
                  </div>
                </>
              )}

              {tab === "Metadata" && (
                <>
                  <div className="st-google">
                    <small>PREVIEW IN GOOGLE</small>
                    <div className="st-google-site">
                      <span>
                        <img src={logo} alt="" />
                      </span>
                      <div>
                        <b>{draft.companyName || "Company"}</b>
                        <em>{typeof window !== "undefined" ? window.location.host : ""}</em>
                      </div>
                    </div>
                    <h4>{draft.metaTitle || "Your page title appears here"}</h4>
                    <p>{draft.metaDescription || "Your description appears here. Write one or two clear sentences."}</p>
                  </div>

                  <div className="admin-form-grid">
                    <label className="admin-field span-2">
                      <span>Page title</span>
                      <input value={draft.metaTitle} onChange={(e) => update("metaTitle", e.target.value)} />
                      <Meter value={draft.metaTitle.length} min={30} max={60} />
                    </label>
                    <label className="admin-field span-2">
                      <span>Description</span>
                      <textarea rows={4} value={draft.metaDescription} onChange={(e) => update("metaDescription", e.target.value)} />
                      <Meter value={draft.metaDescription.length} min={110} max={160} />
                    </label>
                  </div>
                </>
              )}

              {tab === "Admin profile" && (
                <>
                <div className="st-profile">
  <label className="st-avatar" title="Change photo">
    {draft.adminPhoto ? <img src={draft.adminPhoto} alt="" /> : <b>{initials || "AD"}</b>}
    <em>Change</em>
    <input type="file" accept="image/*" onChange={pickPhoto} hidden />
  </label>
  <div>
    <strong>{draft.adminName || "Admin"}</strong>
    <small>Administrator</small>
    <div className="st-profile-actions">
      <label className="st-photo-btn">
        {draft.adminPhoto ? "Change photo" : "Upload photo"}
        <input type="file" accept="image/*" onChange={pickPhoto} hidden />
      </label>
      {draft.adminPhoto && (
        <button type="button" onClick={() => update("adminPhoto", "")}>
          Remove
        </button>
      )}
    </div>
  </div>
</div>
                  <div className="admin-form-grid">
                    <label className="admin-field">
                      <span>Display name</span>
                      <input value={draft.adminName} onChange={(e) => update("adminName", e.target.value)} />
                    </label>
                    <label className="admin-field">
                      <span>Contact email</span>
                      <input type="email" value={draft.adminEmail} onChange={(e) => update("adminEmail", e.target.value)} />
                      <small>Your sign-in email is set on the server.</small>
                    </label>
                  </div>
                </>
              )}

              {tab === "Security" && (
  <>
    <ChangePasswordForm />
    <div className="st-danger">
      <div>
        <strong>Sign out everywhere</strong>
        <p>Ends every active admin session, including this one.</p>
      </div>
      <button type="button" onClick={signOutEverywhere}>
        Sign out of all devices
      </button>
    </div>
  </>
)}
            </motion.div>
          </AnimatePresence>

          {tab !== "Security" && (
            <AnimatePresence>
              {dirty ? (
                <motion.div
                  key="bar"
                  className="st-savebar"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 24 }}
                  transition={{ duration: 0.22 }}
                >
                  <span>You have unsaved changes</span>
                  <div>
                    <button type="button" className="st-discard" onClick={() => setDraft(settings)}>
                      Discard
                    </button>
                    <button type="submit" className="st-save">
                      Save changes
                    </button>
                  </div>
                </motion.div>
              ) : (
                <p key="saved" className="st-saved">
                  ✓ All changes saved
                </p>
              )}
            </AnimatePresence>
          )}
        </form>
      </div>
    </div>
  );
}