import { Link } from "react-router";
import { getCampaignStatus } from "../../../hooks/useFestivalCampaign";
import type { FestivalCampaign } from "../../../types/festival.types";
import StatusBadge from "../StatusBadge";

interface FestivalCampaignCardProps {
  campaign: FestivalCampaign;
  onDuplicate: (campaign: FestivalCampaign) => void;
  onPreview: (campaign: FestivalCampaign) => void;
  onToggle: (campaign: FestivalCampaign) => void;
  onDelete: (campaign: FestivalCampaign) => void;
}

export default function FestivalCampaignCard({
  campaign,
  onDuplicate,
  onPreview,
  onToggle,
  onDelete,
}: FestivalCampaignCardProps) {
  const status = getCampaignStatus(campaign);

  return (
    <article className="festival-admin-card admin-panel">
      <div className="festival-admin-thumbnail" style={{ background: campaign.theme.background }}>
        {campaign.desktopImage ? (
          <img src={campaign.desktopImage} alt="" />
        ) : (
          <span>{campaign.festivalName.slice(0, 2).toUpperCase()}</span>
        )}
        <i style={{ background: campaign.theme.primary }} />
      </div>
      <div className="festival-admin-card-copy">
        <div>
          <span>{campaign.category} / {campaign.year}</span>
          <StatusBadge status={status} />
        </div>
        <h2>{campaign.festivalName}</h2>
        <p>{campaign.campaignTitle}</p>
        <dl>
          <div><dt>Starts</dt><dd>{campaign.startDate} · {campaign.startTime}</dd></div>
          <div><dt>Ends</dt><dd>{campaign.endDate} · {campaign.endTime}</dd></div>
          <div><dt>Priority</dt><dd>{campaign.priority}</dd></div>
        </dl>
      </div>
      <div className="festival-admin-card-actions">
        <Link to={`/admin/festival-manager/edit/${campaign.id}`}>Edit</Link>
        <button onClick={() => onDuplicate(campaign)}>Duplicate</button>
        <button onClick={() => onPreview(campaign)}>Preview</button>
        <button onClick={() => onToggle(campaign)}>
          {campaign.enabled ? "Deactivate" : "Activate"}
        </button>
        <button className="danger" onClick={() => onDelete(campaign)}>Delete</button>
      </div>
    </article>
  );
}
