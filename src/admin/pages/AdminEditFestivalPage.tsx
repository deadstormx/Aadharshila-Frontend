import { Navigate, useParams } from "react-router";
import FestivalCampaignEditor from "../components/festivals/FestivalCampaignEditor";
import { useFestivalCampaigns } from "../../hooks/useFestivalCampaign";
import type { FestivalCampaign } from "../../types/festival.types";

export default function AdminEditFestivalPage() {
  const { id } = useParams<"id">();
  const [campaigns, setCampaigns] = useFestivalCampaigns();
  const campaign = campaigns.find((item) => item.id === id);

  if (!campaign) return <Navigate to="/admin/festival-manager" replace />;

  const save = (updated: FestivalCampaign) => {
    setCampaigns((current) =>
      current.map((item) => (item.id === updated.id ? updated : item)),
    );
  };

  return (
    <div className="admin-page festival-editor-page">
      <div className="admin-page-heading compact">
        <div>
          <span className="admin-kicker">MARKETING & CAMPAIGNS</span>
          <h1>Edit {campaign.festivalName}</h1>
          <p>Changes appear immediately in preview and remain private until saved or published.</p>
        </div>
      </div>
      <FestivalCampaignEditor initialCampaign={campaign} onSave={save} />
    </div>
  );
}
