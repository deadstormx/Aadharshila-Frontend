import { useState, type FormEvent } from "react";
import AdminImageUploader from "../components/AdminImageUploader";
import AdminModal from "../components/AdminModal";
import StatusBadge from "../components/StatusBadge";
import { teamMembers } from "../data/adminMockData";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { AdminImage, TeamMember } from "../types/admin.types";
import { notifyAdmin } from "../utils/adminNotifications";

const emptyMember: TeamMember = { id: "", name: "", designation: "", biography: "", image: "", order: 1, publishStatus: "Draft", demo: false };

export default function AdminTeamPage() {
  const [team, setTeam] = useLocalStorage("aadharshila-admin-team", teamMembers);
  const [editing, setEditing] = useState<TeamMember | null>(null);
  const [deleting, setDeleting] = useState<TeamMember | null>(null);
  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!editing) return;
    const saved = { ...editing, id: editing.id || crypto.randomUUID() };
    setTeam(editing.id ? team.map((item) => item.id === editing.id ? saved : item) : [...team, saved]);
    setEditing(null);
    notifyAdmin("Team profile saved.");
  };
  const profileImage: AdminImage[] = editing?.image ? [{ id: "profile-image", url: editing.image, caption: editing.name, isCover: true }] : [];

  return (
    <div className="admin-page">
      <div className="admin-page-heading"><div><span className="admin-kicker">PEOPLE & PRACTICE</span><h1>Team</h1><p>Manage biographies, profile visibility and display order.</p></div><button className="admin-button primary" onClick={() => setEditing({ ...emptyMember, order: team.length + 1 })}>+ Add team member</button></div>
      <div className="admin-team-admin-grid">
        {team.map((member) => <article className="admin-panel" key={member.id}><div className="admin-team-photo">{member.image ? <img src={member.image} alt={member.name} /> : <span>{member.name === "[Team member]" ? "TM" : member.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}</span>}<i>{String(member.order).padStart(2, "0")}</i></div><div className="admin-team-card-copy"><StatusBadge status={member.publishStatus} /><h2>{member.name}</h2><strong>{member.designation}</strong><p>{member.biography}</p></div><div className="admin-card-actions"><button onClick={() => setEditing(member)}>Edit profile</button><button className="danger-link" onClick={() => setDeleting(member)}>Delete</button></div></article>)}
      </div>
      <AdminModal open={editing !== null} title={editing?.id ? "Edit team member" : "Add team member"} onClose={() => setEditing(null)}>
        {editing && <form className="admin-modal-form" onSubmit={save}><div className="admin-form-grid"><label className="admin-field"><span>Full name</span><input value={editing.name} onChange={(event) => setEditing({ ...editing, name: event.target.value })} required /></label><label className="admin-field"><span>Designation</span><input value={editing.designation} onChange={(event) => setEditing({ ...editing, designation: event.target.value })} required /></label></div><label className="admin-field"><span>Biography</span><textarea rows={5} value={editing.biography} onChange={(event) => setEditing({ ...editing, biography: event.target.value })} /></label>
<label className="admin-field">
  <span>Portfolio link (optional)</span>
  <input
    type="url"
    placeholder="https://their-portfolio.com"
    value={editing.portfolioUrl ?? ""}
    onChange={(event) => setEditing({ ...editing, portfolioUrl: event.target.value })}
  />
</label>
<div className="admin-form-grid"><label className="admin-field"><span>Display order</span><input type="number" value={editing.order} onChange={(event) => setEditing({ ...editing, order: Number(event.target.value) })} /></label><label className="admin-field"><span>Visibility</span><select value={editing.publishStatus} onChange={(event) => setEditing({ ...editing, publishStatus: event.target.value as TeamMember["publishStatus"] })}><option>Published</option><option>Draft</option><option>Hidden</option></select></label></div><AdminImageUploader multiple={false} images={profileImage} onChange={(images) => setEditing({ ...editing, image: images[0]?.url ?? "" })} /><button className="admin-button primary" type="submit">Save profile</button></form>}
      </AdminModal>
      <AdminModal open={deleting !== null} title="Delete team member?" description="This removes the profile from the local demo workspace." confirmLabel="Delete profile" tone="danger" onClose={() => setDeleting(null)} onConfirm={() => { if (deleting) setTeam(team.filter((item) => item.id !== deleting.id)); setDeleting(null); notifyAdmin("Team profile deleted.", "warning"); }} />
    </div>
  );
}
