import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useCompanySettingsData } from "../../hooks/useCmsData";
import type { CompanySettings } from "../types/admin.types";
import { notifyAdmin } from "../utils/adminNotifications";

type SettingsTab = "Company" | "Contact" | "Social" | "Achievements" | "Metadata" | "Admin profile" | "Security";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useCompanySettingsData();
  const [draft, setDraft] = useState<CompanySettings>(settings);
  const [tab, setTab] = useState<SettingsTab>("Company");

  useEffect(() => {
    setDraft(settings);
  }, [settings]);

  const update = <K extends keyof CompanySettings>(key: K, value: CompanySettings[K]) =>
    setDraft((current) => ({ ...current, [key]: value }));

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSettings(draft);
    notifyAdmin("Settings saved.");
  };

  const updateLogo = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") update("logo", reader.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="admin-page">
      <div className="admin-page-heading compact"><div><span className="admin-kicker">WORKSPACE CONFIGURATION</span><h1>Settings</h1><p>Manage company information, metadata and the demo administrator profile.</p></div></div>
      <div className="admin-settings-tabs">{(["Company", "Contact", "Social", "Achievements", "Metadata", "Admin profile", "Security"] as SettingsTab[]).map((item) => <button key={item} className={tab === item ? "active" : ""} onClick={() => setTab(item)}>{item}</button>)}</div>
      <form className="admin-settings-form admin-panel" onSubmit={save}>
        {tab === "Company" && <><div className="admin-settings-intro"><span>CO</span><div><h2>Company information</h2><p>Basic identity used throughout the admin workspace.</p></div></div><div className="admin-logo-manager">{draft.logo ? <img src={draft.logo} alt="Company logo preview" /> : <span>A</span>}<div><strong>Company logo</strong><small>SVG or transparent PNG recommended.</small></div><label className="admin-button secondary"><input type="file" accept="image/*,.svg" onChange={updateLogo} />Upload logo</label><button type="button" className="danger-link" onClick={() => update("logo", "")}>Remove</button></div><div className="admin-form-grid"><label className="admin-field"><span>Company name</span><input value={draft.companyName} onChange={(event) => update("companyName", event.target.value)} /></label><label className="admin-field"><span>Registration number</span><input value={draft.registration} onChange={(event) => update("registration", event.target.value)} /></label><label className="admin-field span-2"><span>Tagline</span><input value={draft.tagline} onChange={(event) => update("tagline", event.target.value)} /></label></div></>}
        {tab === "Contact" && <><div className="admin-settings-intro"><span>CT</span><div><h2>Contact details</h2><p>Verified business contact information.</p></div></div><div className="admin-form-grid"><label className="admin-field"><span>Phone</span><input value={draft.phone} onChange={(event) => update("phone", event.target.value)} /></label><label className="admin-field"><span>Email</span><input type="email" value={draft.email} onChange={(event) => update("email", event.target.value)} /></label><label className="admin-field span-2"><span>Office address</span><textarea rows={3} value={draft.address} onChange={(event) => update("address", event.target.value)} /></label></div></>}
       {tab === "Social" && (
  <>
    <div className="admin-settings-intro">
      <span>SO</span>
      <div>
        <h2>Social media</h2>
        <p>Links displayed in the website footer.</p>
      </div>
    </div>

    <div className="admin-form-grid">
      <label className="admin-field">
        <span>Instagram URL</span>
        <input value={draft.instagram} onChange={(e) => update("instagram", e.target.value)} />
      </label>
      <label className="admin-field">
        <span>Facebook URL</span>
        <input value={draft.facebook} onChange={(e) => update("facebook", e.target.value)} />
      </label>
    </div>

    {(draft.extraLinks ?? []).map((link) => {
      const change = (patch: Partial<typeof link>) =>
        update(
          "extraLinks",
          (draft.extraLinks ?? []).map((l) => (l.id === link.id ? { ...l, ...patch } : l)),
        );

      return (
        <div className="admin-form-grid" key={link.id}>
          <label className="admin-field">
            <span>Name</span>
            <input value={link.label} placeholder="TikTok" onChange={(e) => change({ label: e.target.value })} />
          </label>
          <label className="admin-field">
            <span>URL</span>
            <input type="url" value={link.url} placeholder="https://..." onChange={(e) => change({ url: e.target.value })} />
          </label>
          <button
            type="button"
            className="danger-link"
            onClick={() => update("extraLinks", (draft.extraLinks ?? []).filter((l) => l.id !== link.id))}
          >
            Remove
          </button>
        </div>
      );
    })}

    <button
      type="button"
      className="admin-button secondary"
      onClick={() =>
        update("extraLinks", [...(draft.extraLinks ?? []), { id: crypto.randomUUID(), label: "", url: "" }])
      }
    >
      + Add link
    </button>
  </>
)}
{tab === "Achievements" && (
  <>
    <div className="admin-settings-intro">
      <span>AC</span>
      <div>
        <h2>Achievements</h2>
        <p>Numbers that count up on the homepage. Only add figures that are true.</p>
      </div>
    </div>

    <div className="ach-grid">
      {(draft.achievements ?? []).map((item) => {
        const change = (patch: Partial<typeof item>) =>
          update(
            "achievements",
            (draft.achievements ?? []).map((a) => (a.id === item.id ? { ...a, ...patch } : a)),
          );

        return (
          <div className="ach-card" key={item.id}>
            <button
              type="button"
              className="ach-remove"
              aria-label="Remove achievement"
              onClick={() => update("achievements", (draft.achievements ?? []).filter((a) => a.id !== item.id))}
            >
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
      {["Projects completed", "Happy clients", "Years of experience", "Team members"].map((label) => (
        <button
          key={label}
          type="button"
          onClick={() =>
            update("achievements", [
              ...(draft.achievements ?? []),
              { id: crypto.randomUUID(), value: 0, suffix: "+", label },
            ])
          }
        >
          + {label}
        </button>
      ))}
    </div>
  </>
)}
        {tab === "Metadata" && <><div className="admin-settings-intro"><span>SEO</span><div><h2>Website metadata</h2><p>Default title and description for search previews.</p></div></div><label className="admin-field"><span>Meta title</span><input value={draft.metaTitle} onChange={(event) => update("metaTitle", event.target.value)} /><small>{draft.metaTitle.length} characters</small></label><label className="admin-field"><span>Meta description</span><textarea rows={4} value={draft.metaDescription} onChange={(event) => update("metaDescription", event.target.value)} /><small>{draft.metaDescription.length} characters</small></label><div className="admin-search-preview"><span>Search preview</span><strong>{draft.metaTitle}</strong><small>aadharshila-construction.example</small><p>{draft.metaDescription}</p></div></>}
        {tab === "Admin profile" && <><div className="admin-settings-intro"><span>AD</span><div><h2>Admin profile</h2><p>Identity shown inside this demonstration workspace.</p></div></div><div className="admin-form-grid"><label className="admin-field"><span>Display name</span><input value={draft.adminName} onChange={(event) => update("adminName", event.target.value)} /></label><label className="admin-field"><span>Admin email</span><input type="email" value={draft.adminEmail} onChange={(event) => update("adminEmail", event.target.value)} /></label></div></>}
        {tab === "Security" && <><div className="admin-settings-intro"><span>SC</span><div><h2>Password & security</h2><p>This interface is a non-functional placeholder until secure backend authentication is implemented.</p></div></div><div className="admin-demo-strip warning"><strong>Not production security</strong><span>Password changes cannot be securely implemented in a frontend-only application.</span></div><div className="admin-form-grid disabled"><label className="admin-field"><span>Current password</span><input type="password" disabled value="••••••••" /></label><label className="admin-field"><span>New password</span><input type="password" disabled placeholder="Backend required" /></label></div></>}
        {tab !== "Security" && <div className="admin-settings-actions"><button className="admin-button primary" type="submit">Save settings</button></div>}
      </form>
    </div>
  );
}
