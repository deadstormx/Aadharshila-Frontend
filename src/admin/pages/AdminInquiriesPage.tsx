import { useMemo, useState } from "react";
import { useInquiries } from "../../hooks/useInquiries";
import AdminDataTable from "../components/AdminDataTable";
import AdminModal from "../components/AdminModal";
import StatusBadge from "../components/StatusBadge";
import type { AdminInquiry, AdminTableColumn, InquiryStatus } from "../types/admin.types";
import { notifyAdmin } from "../utils/adminNotifications";
import { FaWhatsapp } from "react-icons/fa6";
import { whatsappLink } from "../utils/whatsapp";

const statuses: Array<"All statuses" | InquiryStatus> = [
  "All statuses",
  "New",
  "Contacted",
  "In Discussion",
  "Completed",
  "Archived",
];

function InquiryActions({ inquiry, onChat }: { inquiry: AdminInquiry; onChat: () => void }) {
  const chat = whatsappLink(inquiry.phone, inquiry.customerName, inquiry.service);
  return (
    <div className="admin-inquiry-actions">
      {chat ? (
        <a className="admin-wa" href={chat} target="_blank" rel="noopener noreferrer" onClick={onChat}>
          <FaWhatsapp aria-hidden="true" /> Chat on WhatsApp
        </a>
      ) : (
        <span className="admin-wa-note">This phone number can't open WhatsApp.</span>
      )}
      <a className="admin-mail" href={`mailto:${inquiry.email}`}>
        Reply by email
      </a>
    </div>
  );
}

export default function AdminInquiriesPage() {
  const { inquiries, updateStatus: saveStatus, remove } = useInquiries();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<(typeof statuses)[number]>("All statuses");
  const [selected, setSelected] = useState<AdminInquiry | null>(null);
  const [deleting, setDeleting] = useState<AdminInquiry | null>(null);

  const visible = useMemo(
    () =>
      inquiries.filter((inquiry) => {
        const matchesStatus = status === "All statuses" || inquiry.status === status;
        const query = `${inquiry.customerName} ${inquiry.email} ${inquiry.service} ${inquiry.location}`.toLowerCase();
        return matchesStatus && query.includes(search.toLowerCase());
      }),
    [inquiries, search, status],
  );

const updateStatus = async (inquiryStatus: InquiryStatus) => {
  if (!selected) return;
  try {
    await saveStatus(selected.id, inquiryStatus);
    setSelected({ ...selected, status: inquiryStatus });
    notifyAdmin(`Inquiry marked ${inquiryStatus}.`);
  } catch {
    notifyAdmin("Could not update the inquiry.", "warning");
  }
};

  const columns: AdminTableColumn<AdminInquiry>[] = [
    {
      key: "customer",
      label: "Customer",
      render: (row) => (
        <div className="admin-primary-cell">
          <strong>{row.customerName}</strong>
          <span>{row.email}</span>
        </div>
      ),
    },
    {
      key: "service",
      label: "Requested service",
      render: (row) => (
        <div className="admin-primary-cell">
          <strong>{row.service}</strong>
          <span>{row.location}</span>
        </div>
      ),
    },
    { key: "budget", label: "Budget", render: (row) => row.budget },
    { key: "date", label: "Submitted", render: (row) => row.submittedAt },
    { key: "status", label: "Status", render: (row) => <StatusBadge status={row.status} /> },
    {
      key: "actions",
      label: "",
      className: "actions",
      render: (row) => {
        const chat = whatsappLink(row.phone, row.customerName, row.service);
        return (
          <div className="admin-row-actions">
            {chat && (
              <a
                className="admin-wa-icon"
                href={chat}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Chat with ${row.customerName} on WhatsApp`}
                title="Chat on WhatsApp"
                onClick={() => {
                  if (row.status === "New") void saveStatus(row.id, "Contacted");
                }}
              >
                <FaWhatsapp aria-hidden="true" />
              </a>
            )}
            <button className="admin-table-link" onClick={() => setSelected(row)}>
              Open →
            </button>
            <button className="danger-link" onClick={() => setDeleting(row)}>
              Delete
            </button>
          </div>
        );
      },
    },
  ];

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div>
          <span className="admin-kicker">CUSTOMER CONTACT</span>
          <h1>Inquiries</h1>
          <p>Review project requests and track every conversation.</p>
        </div>
        <span className="admin-heading-count">
          <strong>{inquiries.filter((item) => item.status === "New").length}</strong> new inquiries
        </span>
      </div>
      <section className="admin-panel">
        <div className="admin-toolbar">
          <label className="admin-list-search">
            <span>⌕</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search name, service or location..."
            />
          </label>
          <select
            className="admin-filter-select"
            value={status}
            onChange={(event) => setStatus(event.target.value as (typeof statuses)[number])}
          >
            {statuses.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          <span className="admin-result-count">{visible.length} inquiries</span>
        </div>
        <AdminDataTable
          columns={columns}
          rows={visible}
          emptyTitle="No matching inquiries"
          emptyText="Try another search or status filter."
        />
      </section>
      <AdminModal
        open={selected !== null}
        title={selected?.customerName ?? "Inquiry details"}
        onClose={() => setSelected(null)}
      >
        {selected && (
          <div className="admin-inquiry-detail">
            <div className="admin-inquiry-summary">
              <StatusBadge status={selected.status} />
              <span>Submitted {selected.submittedAt}</span>
              <small>{selected.demo ? "Demo inquiry" : "Website submission"}</small>
            </div>
            <dl>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${selected.email}`}>{selected.email}</a>
                </dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>
  <a href={`tel:${selected.phone}`}>{selected.phone}</a>
</dd>
              </div>
              <div>
                <dt>Service</dt>
                <dd>{selected.service}</dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>{selected.location}</dd>
              </div>
              <div>
                <dt>Budget</dt>
                <dd>{selected.budget}</dd>
              </div>
            </dl>
            <div className="admin-inquiry-message">
              <span>MESSAGE</span>
              <p>{selected.message}</p>
            </div>
            <InquiryActions
  inquiry={selected}
  onChat={() => {
    if (selected.status === "New") void updateStatus("Contacted");
  }}
/>
            <label className="admin-field">
              <span>Update inquiry status</span>
              <select
                value={selected.status}
                onChange={(event) => updateStatus(event.target.value as InquiryStatus)}
              >
                {statuses.slice(1).map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
          </div>
        )}
      </AdminModal>
      <AdminModal
        open={deleting !== null}
        title={`Delete inquiry from ${deleting?.customerName ?? "client"}?`}
        description="This cannot be undone."
        confirmLabel="Delete inquiry"
        tone="danger"
        onClose={() => setDeleting(null)}
       onConfirm={async () => {
  if (!deleting) return;
  try {
    await remove(deleting.id);
    if (selected?.id === deleting.id) setSelected(null);
    notifyAdmin("Inquiry deleted.", "warning");
  } catch {
    notifyAdmin("Could not delete the inquiry.", "warning");
  }
  setDeleting(null);
}}
      />
    </div>
  );
}
