import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useProjectsData, useWebsiteContentData } from "../../hooks/useCmsData";
import type { WebsiteContent } from "../types/admin.types";
import { notifyAdmin } from "../utils/adminNotifications";

type ContentTab = "Homepage" | "About" | "Contact";

export default function AdminWebsiteContentPage() {
  const [content, setContent] = useWebsiteContentData();
  const [projects] = useProjectsData();
  const [draft, setDraft] = useState<WebsiteContent>(content);
  const [tab, setTab] = useState<ContentTab>("Homepage");

  useEffect(() => {
    setDraft(content);
  }, [content]);

  const update = <K extends keyof WebsiteContent>(key: K, value: WebsiteContent[K]) =>
    setDraft((current) => ({ ...current, [key]: value }));

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setContent(draft);
    notifyAdmin(`${tab} content saved and published locally.`);
  };

 const pickImage =
  (field: "heroImage" | "ctaImage") => (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") update(field, reader.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div>
          <span className="admin-kicker">PUBLIC WEBSITE CMS</span>
          <h1>Website content</h1>
          <p>Edit key public-facing copy and contact information.</p>
        </div>
        <a className="admin-button secondary" href="/" target="_blank" rel="noreferrer">
          Preview website ↗
        </a>
      </div>
      <div className="admin-content-layout">
        <aside className="admin-content-nav admin-panel">
          <span className="admin-kicker">CONTENT SECTIONS</span>
          {(["Homepage", "About", "Contact"] as ContentTab[]).map((item, index) => (
            <button
              key={item}
              className={tab === item ? "active" : ""}
              onClick={() => setTab(item)}
            >
              <span>0{index + 1}</span>
              <strong>{item}</strong>
              <i>→</i>
            </button>
          ))}
          <div>
            <strong>Synced locally</strong>
            <p>
              Saved changes immediately update the public Homepage, About, Contact, and Footer
              sections on the public website.
            </p>
          </div>
        </aside>
        <form className="admin-content-form" onSubmit={save}>
          {tab === "Homepage" && (
            <>
              <section className="admin-panel admin-form-section">
                <div className="admin-form-section-head">
                  <span>01</span>
                  <div>
                    <h2>Hero content</h2>
                    <p>The primary message visitors see first.</p>
                  </div>
                </div>
                <label className="admin-field">
                  <span>Hero heading</span>
                  <input
                    value={draft.heroHeading}
                    onChange={(event) => update("heroHeading", event.target.value)}
                  />
                </label>
                <label className="admin-field">
                  <span>Hero description</span>
                  <textarea
                    rows={3}
                    value={draft.heroDescription}
                    onChange={(event) => update("heroDescription", event.target.value)}
                  />
                </label>
                <label className="admin-field">
                  <span>Primary CTA text</span>
                  <input
                    value={draft.heroCta}
                    onChange={(event) => update("heroCta", event.target.value)}
                  />
                </label>
                <div className="admin-content-image-placeholder">
                  <img src={draft.heroImage} alt="Current hero preview" />
                  <div>
                    <strong>Hero background image</strong>
                  <small>Main image at the top of the homepage.</small>
                  </div>
                  <label>
                    <input type="file" accept="image/*" onChange={pickImage("heroImage")} />
                    Replace
                  </label>
                </div>
                <div className="admin-content-image-placeholder">
  {draft.ctaImage && <img src={draft.ctaImage} alt="Contact banner preview" />}
  <div>
    <strong>Contact banner background</strong>
    <small>
      {draft.ctaImage
        ? "Photo behind “Have a Vision? Let's Build It Together.”"
        : "Using the default photo. Replace it with one of your own projects."}
    </small>
  </div>
  <label>
    <input type="file" accept="image/*" onChange={pickImage("ctaImage")} />
    Replace
  </label>
</div>
              </section>
              <section className="admin-panel admin-form-section">
                <div className="admin-form-section-head">
                  <span>02</span>
                  <div>
                    <h2>Introduction</h2>
                    <p>The Aadharshila brand statement.</p>
                  </div>
                </div>
                <label className="admin-field">
                  <span>Introduction heading</span>
                  <input
                    value={draft.introHeading}
                    onChange={(event) => update("introHeading", event.target.value)}
                  />
                </label>
                <label className="admin-field">
                  <span>Introduction description</span>
                  <textarea
                    rows={4}
                    value={draft.introDescription}
                    onChange={(event) => update("introDescription", event.target.value)}
                  />
                </label>
              </section>
              <section className="admin-panel admin-form-section">
                <div className="admin-form-section-head">
                  <span>03</span>
                  <div>
                    <h2>Featured projects</h2>
                    <p>Select projects to prioritize on the homepage.</p>
                  </div>
                </div>
                <div className="admin-featured-picker">
                  {projects.map((project) => (
                    <label key={project.id}>
                      <input
                        type="checkbox"
                        checked={draft.featuredProjectIds.includes(project.id)}
                        onChange={(event) =>
                          update(
                            "featuredProjectIds",
                            event.target.checked
                              ? [...draft.featuredProjectIds, project.id]
                              : draft.featuredProjectIds.filter((id) => id !== project.id),
                          )
                        }
                      />
                      {project.images[0]?.url ? (
                        <img src={project.images[0].url} alt="" />
                      ) : (
                        <span
                          style={{
                            width: 44,
                            height: 36,
                            display: "grid",
                            placeItems: "center",
                            background: "var(--admin-surface)",
                            border: "1px solid var(--admin-border)",
                            fontSize: "0.65rem",
                          }}
                        >
                          PR
                        </span>
                      )}
                      <span>
                        <strong>{project.title}</strong>
                        <small>{project.location}</small>
                      </span>
                    </label>
                  ))}
                </div>
              </section>
            </>
          )}
          {tab === "About" && (
            <section className="admin-panel admin-form-section">
              <div className="admin-form-section-head">
                <span>01</span>
                <div>
                  <h2>Company story</h2>
                  <p>Core language for the About page.</p>
                </div>
              </div>
              <label className="admin-field">
                <span>Company description</span>
                <textarea
                  rows={6}
                  value={draft.companyDescription}
                  onChange={(event) => update("companyDescription", event.target.value)}
                />
              </label>
              <label className="admin-field">
                <span>Mission</span>
                <textarea
                  rows={3}
                  value={draft.mission}
                  onChange={(event) => update("mission", event.target.value)}
                />
              </label>
              <label className="admin-field">
                <span>Vision</span>
                <textarea
                  rows={3}
                  value={draft.vision}
                  onChange={(event) => update("vision", event.target.value)}
                />
              </label>
              <label className="admin-field">
                <span>Company values</span>
                <input
                  value={draft.values}
                  onChange={(event) => update("values", event.target.value)}
                />
                <small>Separate values with commas.</small>
              </label>
            </section>
          )}
          {tab === "Contact" && (
            <section className="admin-panel admin-form-section">
              <div className="admin-form-section-head">
                <span>01</span>
                <div>
                  <h2>Contact information</h2>
                  <p>Keep public contact details accurate and verified.</p>
                </div>
              </div>
              <div className="admin-form-grid">
                <label className="admin-field">
                  <span>Company phone</span>
                  <input
                    value={draft.phone}
                    onChange={(event) => update("phone", event.target.value)}
                  />
                </label>
                <label className="admin-field">
                  <span>Email</span>
                  <input
                    type="email"
                    value={draft.email}
                    onChange={(event) => update("email", event.target.value)}
                  />
                </label>
                <label className="admin-field span-2">
                  <span>Office address</span>
                  <input
                    value={draft.address}
                    onChange={(event) => update("address", event.target.value)}
                  />
                </label>
                <label className="admin-field span-2">
                  <span>Google Maps link</span>
                  <input
                    type="url"
                    value={draft.mapsUrl}
                    onChange={(event) => update("mapsUrl", event.target.value)}
                    placeholder="https://"
                  />
                </label>
                <label className="admin-field">
                  <span>Instagram</span>
                  <input
                    type="url"
                    value={draft.instagram}
                    onChange={(event) => update("instagram", event.target.value)}
                  />
                </label>
                <label className="admin-field">
                  <span>Facebook</span>
                  <input
                    type="url"
                    value={draft.facebook}
                    onChange={(event) => update("facebook", event.target.value)}
                  />
                </label>
              </div>
            </section>
          )}
          <div className="admin-sticky-save">
            <span>Changes sync directly with public pages on the public website.</span>
            <button className="admin-button primary" type="submit">
              Save {tab.toLowerCase()} content
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
