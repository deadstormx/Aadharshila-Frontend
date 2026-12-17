import { useMemo, useState, type FormEvent } from "react";
import { useServicesData } from "../../hooks/useCmsData";
import AdminImageUploader from "../components/AdminImageUploader";
import AdminModal from "../components/AdminModal";
import StatusBadge from "../components/StatusBadge";
import type { AdminImage, AdminService } from "../types/admin.types";
import { notifyAdmin } from "../utils/adminNotifications";

const emptyService: AdminService = {
  id: "",
  title: "",
  description: "",
  image: "",
  order: 1,
  publishStatus: "Draft",
  demo: false,
};

export default function AdminServicesPage() {
  const [services, setServices] = useServicesData();
  const [editing, setEditing] = useState<AdminService | null>(null);
  const [deleting, setDeleting] = useState<AdminService | null>(null);
  const [error, setError] = useState("");

  const sortedServices = useMemo(
    () => [...services].sort((a, b) => a.order - b.order),
    [services],
  );

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!editing) return;
    if (!editing.title.trim() || !editing.description.trim()) {
      setError("Service title and description are required.");
      return;
    }
    setError("");
    const saved: AdminService = {
      ...editing,
      id: editing.id || crypto.randomUUID(),
      title: editing.title.trim(),
      description: editing.description.trim(),
      order: Math.max(1, Number(editing.order) || 1),
    };
    setServices((current) =>
      editing.id
        ? current.map((item) => (item.id === editing.id ? saved : item))
        : [...current, saved],
    );
    setEditing(null);
    notifyAdmin("Service saved successfully.");
  };

  const move = (id: string, direction: -1 | 1) => {
    const index = sortedServices.findIndex((item) => item.id === id);
    const nextIndex = index + direction;
    if (index < 0 || nextIndex < 0 || nextIndex >= sortedServices.length) return;
    const reordered = [...sortedServices];
    [reordered[index], reordered[nextIndex]] = [reordered[nextIndex], reordered[index]];
    setServices(reordered.map((item, itemIndex) => ({ ...item, order: itemIndex + 1 })));
    notifyAdmin("Service display order updated.");
  };

  const uploadImages: AdminImage[] = editing?.image
    ? [{ id: "service-image", url: editing.image, caption: editing.title, isCover: true }]
    : [];

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div>
          <span className="admin-kicker">CONTENT MANAGEMENT</span>
          <h1>Services</h1>
          <p>Manage expertise, display order and visibility across the website.</p>
        </div>
        <button
          className="admin-button primary"
          onClick={() => {
            setError("");
            setEditing({ ...emptyService, order: sortedServices.length + 1 });
          }}
        >
          + Add service
        </button>
      </div>
      {sortedServices.length > 0 ? (
        <div className="admin-service-admin-list">
          {sortedServices.map((service, index) => (
            <article className="admin-panel" key={service.id}>
              <div className="admin-order-controls">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <button disabled={index === 0} onClick={() => move(service.id, -1)}>
                  ↑
                </button>
                <button
                  disabled={index === sortedServices.length - 1}
                  onClick={() => move(service.id, 1)}
                >
                  ↓
                </button>
              </div>
              <div className="admin-service-thumb">
                {service.image ? <img src={service.image} alt="" /> : <span>SV</span>}
              </div>
              <div className="admin-service-copy">
                <div>
                  <h2>{service.title}</h2>
                  <StatusBadge status={service.publishStatus} />
                </div>
                <p>{service.description}</p>
                <small>
                  {service.demo ? "Demo content" : "Custom content"} • Display order {service.order}
                </small>
              </div>
              <div className="admin-card-actions">
                <button
                  onClick={() => {
                    setError("");
                    setEditing(service);
                  }}
                >
                  Edit
                </button>
                <button className="danger-link" onClick={() => setDeleting(service)}>
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <section className="admin-panel admin-empty-state">
          <span>SV</span>
          <h3>No services configured</h3>
          <p>Add a service to display your disciplines on the homepage and services page.</p>
        </section>
      )}
      <AdminModal
        open={editing !== null}
        title={editing?.id ? "Edit service" : "Add service"}
        onClose={() => setEditing(null)}
      >
        {editing && (
          <form className="admin-modal-form" onSubmit={save} noValidate>
            <label className="admin-field">
              <span>Service title</span>
              <input
                value={editing.title}
                onChange={(event) => setEditing({ ...editing, title: event.target.value })}
                required
              />
            </label>
            <label className="admin-field">
              <span>Description</span>
              <textarea
                rows={4}
                value={editing.description}
                onChange={(event) => setEditing({ ...editing, description: event.target.value })}
                required
              />
            </label>
            <div className="admin-form-grid">
              <label className="admin-field">
                <span>Display order</span>
                <input
                  type="number"
                  min="1"
                  value={editing.order}
                  onChange={(event) =>
                    setEditing({ ...editing, order: Number(event.target.value) })
                  }
                />
              </label>
              <label className="admin-field">
                <span>Visibility</span>
                <select
                  value={editing.publishStatus}
                  onChange={(event) =>
                    setEditing({
                      ...editing,
                      publishStatus: event.target.value as AdminService["publishStatus"],
                    })
                  }
                >
                  <option>Published</option>
                  <option>Draft</option>
                  <option>Hidden</option>
                </select>
              </label>
            </div>
            <AdminImageUploader
              multiple={false}
              images={uploadImages}
              onChange={(images) => setEditing({ ...editing, image: images[0]?.url ?? "" })}
            />
            {error && <p className="admin-form-error">{error}</p>}
            <button className="admin-button primary" type="submit">
              Save service
            </button>
          </form>
        )}
      </AdminModal>
      <AdminModal
        open={deleting !== null}
        title={`Delete ${deleting?.title ?? "service"}?`}
        description="This removes the service from the local demo list."
        confirmLabel="Delete service"
        tone="danger"
        onClose={() => setDeleting(null)}
        onConfirm={() => {
          if (deleting) {
            setServices((current) => current.filter((item) => item.id !== deleting.id));
          }
          setDeleting(null);
          notifyAdmin("Service deleted.", "warning");
        }}
      />
    </div>
  );
}
