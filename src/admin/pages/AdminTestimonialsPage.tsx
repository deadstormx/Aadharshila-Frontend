import { useState, type FormEvent } from "react";
import { useTestimonialsData } from "../../hooks/useCmsData";
import AdminImageUploader from "../components/AdminImageUploader";
import AdminModal from "../components/AdminModal";
import StatusBadge from "../components/StatusBadge";
import type { AdminImage, AdminTestimonial } from "../types/admin.types";
import { notifyAdmin } from "../utils/adminNotifications";

const emptyTestimonial: AdminTestimonial = {
  id: "",
  clientName: "",
  projectType: "",
  feedback: "",
  photo: "",
    location: "",
      photoCutout: false,
  publishStatus: "Draft",
  verified: false,
  demo: false,
};

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useTestimonialsData();
  const [editing, setEditing] = useState<AdminTestimonial | null>(null);
  const [deleting, setDeleting] = useState<AdminTestimonial | null>(null);
  const [error, setError] = useState("");

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!editing) return;
    if (!editing.clientName.trim() || !editing.projectType.trim() || !editing.feedback.trim()) {
      setError("Client name, project type, and feedback are all required.");
      return;
    }
    setError("");
    const saved: AdminTestimonial = {
      ...editing,
      id: editing.id || crypto.randomUUID(),
      clientName: editing.clientName.trim(),
      projectType: editing.projectType.trim(),
      feedback: editing.feedback.trim(),
    };
    setTestimonials((current) =>
      editing.id
        ? current.map((item) => (item.id === editing.id ? saved : item))
        : [...current, saved],
    );
    setEditing(null);
    notifyAdmin("Testimonial saved.");
  };

  const photoImages: AdminImage[] = editing?.photo
    ? [{ id: "testimonial-photo", url: editing.photo, caption: editing.clientName, isCover: true }]
    : [];

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div>
          <span className="admin-kicker">CLIENT PERSPECTIVES</span>
          <h1>Testimonials</h1>
          <p>Keep demo feedback separate from verified client reviews.</p>
        </div>
        <button
          className="admin-button primary"
          onClick={() => {
            setError("");
            setEditing(emptyTestimonial);
          }}
        >
          + Add testimonial
        </button>
      </div>
      <div className="admin-demo-strip warning">
        <strong>Review integrity</strong>
        <span>Demo testimonials must never be presented as verified client feedback.</span>
      </div>
      {testimonials.length > 0 ? (
        <div className="admin-testimonial-grid">
          {testimonials.map((testimonial) => (
            <article className="admin-panel" key={testimonial.id}>
              <div className="admin-testimonial-top">
                <span className="admin-client-avatar">
                  {testimonial.photo ? (
                    <img src={testimonial.photo} alt="" />
                  ) : (
                    testimonial.clientName.slice(0, 2).toUpperCase()
                  )}
                </span>
                <div>
                  <strong>{testimonial.clientName}</strong>
                  <small>{testimonial.projectType}</small>
                </div>
                <StatusBadge status={testimonial.publishStatus} />
              </div>
              <blockquote>“{testimonial.feedback}”</blockquote>
              <div className="admin-testimonial-flags">
                <span className={testimonial.verified ? "verified" : ""}>
                  {testimonial.verified ? "Verified review" : "Unverified"}
                </span>
                <span>{testimonial.demo ? "Demo data" : "Custom entry"}</span>
              </div>
              <div className="admin-card-actions">
                <button
                  onClick={() => {
                    setError("");
                    setEditing(testimonial);
                  }}
                >
                  Edit
                </button>
                <button className="danger-link" onClick={() => setDeleting(testimonial)}>
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <section className="admin-panel admin-empty-state">
          <span>TE</span>
          <h3>No testimonials yet</h3>
          <p>Add a client reflection to feature it on the homepage.</p>
        </section>
      )}
      <AdminModal
        open={editing !== null}
        title={editing?.id ? "Edit testimonial" : "Add testimonial"}
        onClose={() => setEditing(null)}
      >
        {editing && (
          <form className="admin-modal-form" onSubmit={save} noValidate>
            <div className="admin-form-grid">
              <label className="admin-field">
                <span>Client name</span>
                <input
                  value={editing.clientName}
                  onChange={(event) => setEditing({ ...editing, clientName: event.target.value })}
                  required
                />
              </label>
              <label className="admin-field">
                <span>Project type</span>
                <input
                  value={editing.projectType}
                  onChange={(event) => setEditing({ ...editing, projectType: event.target.value })}
                  required
                />
              </label>
            </div>
            <label className="admin-field">
              <span>Client feedback</span>
              <div className="admin-form-grid">
  <label className="admin-field">
    <span>Project location</span>
    <input
      placeholder="Budhanilkantha, Kathmandu"
      value={editing.location ?? ""}
      onChange={(event) => setEditing({ ...editing, location: event.target.value })}
    />
  </label>
 
</div>
              <textarea
                rows={5}
                value={editing.feedback}
                onChange={(event) => setEditing({ ...editing, feedback: event.target.value })}
                required
              />
            </label>
            <div className="admin-form-grid">
              <label className="admin-field">
                <span>Visibility</span>
                <select
                  value={editing.publishStatus}
                  onChange={(event) =>
                    setEditing({
                      ...editing,
                      publishStatus: event.target.value as AdminTestimonial["publishStatus"],
                    })
                  }
                >
                  <option>Published</option>
                  <option>Draft</option>
                  <option>Hidden</option>
                </select>
              </label>
              <label className="admin-check-field">
                <input
                  type="checkbox"
                  checked={editing.verified}
                  onChange={(event) => setEditing({ ...editing, verified: event.target.checked })}
                />
                <span>
                  <strong>Verified review</strong>
                  <small>Confirm only with client approval</small>
                </span>
              </label>
            </div>
            <AdminImageUploader
              multiple={false}
              images={photoImages}
              onChange={(images) => setEditing({ ...editing, photo: images[0]?.url ?? "" })}
            />
            <label className="admin-switch">
  <input
    type="checkbox"
    checked={editing.photoCutout ?? false}
    onChange={(event) => setEditing({ ...editing, photoCutout: event.target.checked })}
  />
  <span />
  <div>
    <strong>Background removed</strong>
    <small>Tick this if the photo is a cut-out with a transparent background</small>
  </div>
</label>
            {error && <p className="admin-form-error">{error}</p>}
            <button className="admin-button primary" type="submit">
              Save testimonial
            </button>
          </form>
        )}
      </AdminModal>
      <AdminModal
        open={deleting !== null}
        title="Delete testimonial?"
        description="This cannot be undone."
        confirmLabel="Delete"
        tone="danger"
        onClose={() => setDeleting(null)}
        onConfirm={() => {
          if (deleting) {
            setTestimonials((current) => current.filter((item) => item.id !== deleting.id));
          }
          setDeleting(null);
          notifyAdmin("Testimonial deleted.", "warning");
        }}
      />
    </div>
  );
}
