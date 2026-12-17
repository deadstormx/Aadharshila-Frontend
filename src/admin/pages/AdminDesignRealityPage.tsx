import { useState, type FormEvent } from "react";
import DesignRealitySlider from "../../components/portfolio/DesignRealitySlider";
import { saveComparison, useComparisons } from "../../hooks/useComparisons";
import { api } from "../../lib/api";
import type { DesignRealityComparison, PortfolioImage } from "../../types/portfolio.types";
import AdminImageUploader from "../components/AdminImageUploader";
import AdminModal from "../components/AdminModal";
import StatusBadge from "../components/StatusBadge";
import { notifyAdmin } from "../utils/adminNotifications";

const blankImage: PortfolioImage = { id: "", url: "", caption: "", isCover: true };

const emptyComparison: DesignRealityComparison = {
  id: "",
  title: "",
  location: "",
  description: "",
  designImage: blankImage,
  completedImage: blankImage,
  projectSlug: "",
  publishStatus: "Draft",
  order: 1,
  verifiedPair: false,
  demonstration: false,
};

const imageList = (image: PortfolioImage) => (image.url ? [image] : []);

export default function AdminDesignRealityPage() {
  const { comparisons, reload } = useComparisons("/comparisons/all");
  const [editing, setEditing] = useState<DesignRealityComparison | null>(null);
  const [pendingDelete, setPendingDelete] = useState<DesignRealityComparison | null>(null);
  const [saving, setSaving] = useState(false);

  const save = async (event: FormEvent) => {
    event.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      await saveComparison(editing);
      await reload();
      setEditing(null);
      notifyAdmin("Design comparison saved.");
    } catch (err) {
      notifyAdmin(err instanceof Error ? err.message : "Could not save.", "warning");
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    try {
      await api(`/comparisons/${pendingDelete.id}`, { method: "DELETE" });
      await reload();
      notifyAdmin("Comparison deleted.", "warning");
    } catch {
      notifyAdmin("Could not delete.", "warning");
    }
    setPendingDelete(null);
  };

  const addNew = () =>
    setEditing({
      ...emptyComparison,
      designImage: { ...blankImage },
      completedImage: { ...blankImage },
      order: comparisons.length + 1,
    });

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div>
          <span className="admin-kicker">VISION TO REALITY</span>
          <h1>Design vs Reality Management</h1>
          <p>Pair an original design and actual completed photograph from the same verified property.</p>
        </div>
        <button className="admin-button primary" onClick={addNew}>
          + Add comparison
        </button>
      </div>

      <section className="admin-comparison-list">
        {comparisons.map((comparison) => (
          <article className="admin-panel" key={comparison.id}>
            <DesignRealitySlider comparison={comparison} />
            <div>
              <span className="admin-kicker">
                {comparison.demonstration ? "DEMONSTRATION" : "PROJECT COMPARISON"}
              </span>
              <h2>{comparison.title}</h2>
              <p>{comparison.location}</p>
              <div className="admin-portfolio-status">
                <StatusBadge status={comparison.publishStatus} />
                <StatusBadge status={comparison.verifiedPair ? "Verified pair" : "Unverified pair"} />
              </div>
              <div className="admin-card-actions">
                <button onClick={() => setEditing(comparison)}>Edit</button>
                <button className="danger-link" onClick={() => setPendingDelete(comparison)}>
                  Delete
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      <AdminModal
        open={editing !== null}
        title={editing?.id ? "Edit comparison" : "Add comparison"}
        onClose={() => setEditing(null)}
      >
        {editing && (
          <form className="admin-modal-form" onSubmit={save}>
            <div className="admin-form-grid">
              <label className="admin-field span-2">
                <span>Project title</span>
                <input
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  required
                />
              </label>
              <label className="admin-field">
                <span>Location</span>
                <input
                  value={editing.location}
                  onChange={(e) => setEditing({ ...editing, location: e.target.value })}
                />
              </label>
              <label className="admin-field">
                <span>Completed project slug</span>
                <input
                  value={editing.projectSlug}
                  onChange={(e) => setEditing({ ...editing, projectSlug: e.target.value })}
                />
              </label>
              <label className="admin-field span-2">
                <span>Description</span>
                <textarea
                  rows={4}
                  value={editing.description}
                  onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                />
              </label>
              <label className="admin-field">
                <span>Display order</span>
                <input
                  type="number"
                  value={editing.order}
                  onChange={(e) => setEditing({ ...editing, order: Number(e.target.value) })}
                />
              </label>
              <label className="admin-field">
                <span>Publishing</span>
                <select
                  value={editing.publishStatus}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      publishStatus: e.target.value as DesignRealityComparison["publishStatus"],
                    })
                  }
                >
                  <option>Draft</option>
                  <option>Published</option>
                </select>
              </label>
            </div>

            <h3>Original architectural render</h3>
            <AdminImageUploader
              multiple={false}
              images={imageList(editing.designImage)}
              onChange={(images) => setEditing({ ...editing, designImage: images[0] ?? blankImage })}
            />

            <h3>Actual completed photograph</h3>
            <AdminImageUploader
              multiple={false}
              images={imageList(editing.completedImage)}
              onChange={(images) => setEditing({ ...editing, completedImage: images[0] ?? blankImage })}
            />

            <label className="admin-switch">
              <input
                type="checkbox"
                checked={editing.verifiedPair}
                onChange={(e) => setEditing({ ...editing, verifiedPair: e.target.checked })}
              />
              <span />
              <div>
                <strong>Verified same-property pair</strong>
                <small>Both images are confirmed to represent the same property</small>
              </div>
            </label>

            <label className="admin-switch">
              <input
                type="checkbox"
                checked={editing.demonstration}
                onChange={(e) => setEditing({ ...editing, demonstration: e.target.checked })}
              />
              <span />
              <div>
                <strong>Demonstration label</strong>
                <small>Clearly identify non-project sample content</small>
              </div>
            </label>

            {editing.designImage.url && editing.completedImage.url && (
              <div className="admin-comparison-preview">
                <h3>Comparison preview</h3>
                <DesignRealitySlider comparison={editing} />
              </div>
            )}

            <button className="admin-button primary" type="submit" disabled={saving}>
              {saving ? "Uploading and saving…" : "Save comparison"}
            </button>
          </form>
        )}
      </AdminModal>

      <AdminModal
        open={pendingDelete !== null}
        title={`Delete ${pendingDelete?.title ?? "comparison"}?`}
        confirmLabel="Delete comparison"
        tone="danger"
        onClose={() => setPendingDelete(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}