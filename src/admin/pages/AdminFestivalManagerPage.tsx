import { useMemo, useState } from "react";
import { Link } from "react-router";
import FestivalCampaignCard from "../components/festivals/FestivalCampaignCard";
import FestivalPreview from "../components/festivals/FestivalPreview";
import AdminModal from "../components/AdminModal";
import DashboardStatCard from "../components/DashboardStatCard";
import {
  getCampaignStatus,
  selectActiveCampaign,
  useFestivalCampaigns,
} from "../../hooks/useFestivalCampaign";
import type { FestivalCampaign, FestivalStatus } from "../../types/festival.types";
import { notifyAdmin } from "../utils/adminNotifications";

export default function AdminFestivalManagerPage() {
  const [campaigns, setCampaigns] = useFestivalCampaigns();
  const [preview, setPreview] = useState<FestivalCampaign | null>(null);
  const [pendingDelete, setPendingDelete] = useState<FestivalCampaign | null>(null);
  const active = selectActiveCampaign(campaigns);
  const counts = useMemo(() => {
    const count = (status: FestivalStatus) =>
      campaigns.filter((campaign) => getCampaignStatus(campaign) === status).length;
    return {
      scheduled: count("Scheduled"),
      draft: count("Draft"),
      expired: count("Expired"),
    };
  }, [campaigns]);

  const duplicate = (campaign: FestivalCampaign) => {
    const copy: FestivalCampaign = {
      ...campaign,
      id: crypto.randomUUID(),
      festivalName: `${campaign.festivalName} copy`,
      status: "Draft",
      enabled: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      demo: false,
    };
    setCampaigns((current) => [...current, copy]);
    notifyAdmin("Campaign duplicated as a draft.");
  };

  const toggle = (campaign: FestivalCampaign) => {
    const nextEnabled = !campaign.enabled;
    const computedStatus = nextEnabled
      ? getCampaignStatus({ ...campaign, enabled: true, status: "Active" })
      : "Disabled";

    setCampaigns((current) =>
      current.map((item) =>
        item.id === campaign.id
          ? {
              ...item,
              enabled: nextEnabled,
              status: computedStatus,
              updatedAt: new Date().toISOString(),
            }
          : item,
      ),
    );
    notifyAdmin(nextEnabled ? "Campaign enabled for its schedule." : "Campaign deactivated.");
  };

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div>
          <span className="admin-kicker">MARKETING & CAMPAIGNS</span>
          <h1>Festival Manager</h1>
          <p>Create, schedule and publish campaign-specific experiences without changing the base website theme.</p>
        </div>
        <div className="admin-heading-actions">
          <Link className="admin-button primary" to="/admin/festival-manager/create">
            + Create campaign
          </Link>
        </div>
      </div>

      <div className="admin-demo-strip warning">
        <strong>Frontend demonstration</strong>
        <span>Campaigns are stored in this browser. Reliable scheduled publishing will be connected to the future backend.</span>
      </div>

      <section className="admin-stats festival-admin-stats">
        <DashboardStatCard label="Total campaigns" value={campaigns.length} detail="Local campaign records" code="TC" />
        <DashboardStatCard label="Active campaign" value={active ? 1 : 0} detail={active?.festivalName ?? "No live campaign"} code="AC" />
        <DashboardStatCard label="Scheduled" value={counts.scheduled} detail="Awaiting start window" code="SC" />
        <DashboardStatCard label="Draft" value={counts.draft} detail="Not visible publicly" code="DR" />
        <DashboardStatCard label="Expired" value={counts.expired} detail="Past campaign window" code="EX" />
      </section>

      {active && (
        <section className="festival-active-summary admin-panel">
          <span style={{ background: active.theme.primary }} />
          <div>
            <small>PRIMARY CAMPAIGN</small>
            <strong>{active.festivalName}</strong>
            <p>Priority {active.priority} · {active.placements.length} public placement{active.placements.length === 1 ? "" : "s"}</p>
          </div>
          <button onClick={() => setPreview(active)}>Preview active campaign</button>
        </section>
      )}

      <section className="festival-admin-grid">
        {campaigns.map((campaign) => (
          <FestivalCampaignCard
            key={campaign.id}
            campaign={campaign}
            onDuplicate={duplicate}
            onPreview={setPreview}
            onToggle={toggle}
            onDelete={setPendingDelete}
          />
        ))}
      </section>

      {campaigns.length === 0 && (
        <section className="admin-panel admin-empty-state">
          <span>FC</span>
          <h3>No festival campaigns yet</h3>
          <p>Create a campaign to begin designing a scheduled public experience.</p>
        </section>
      )}

      <AdminModal open={preview !== null} title={`${preview?.festivalName ?? "Campaign"} preview`} onClose={() => setPreview(null)}>
        {preview && <FestivalPreview campaign={preview} />}
      </AdminModal>
      <AdminModal
        open={pendingDelete !== null}
        title={`Delete ${pendingDelete?.festivalName ?? "campaign"}?`}
        description="This removes the campaign from local demo storage and cannot be undone."
        confirmLabel="Delete campaign"
        tone="danger"
        onClose={() => setPendingDelete(null)}
        onConfirm={() => {
          if (pendingDelete) {
            setCampaigns((current) => current.filter((item) => item.id !== pendingDelete.id));
            notifyAdmin("Campaign deleted.", "warning");
          }
          setPendingDelete(null);
        }}
      />
    </div>
  );
}
