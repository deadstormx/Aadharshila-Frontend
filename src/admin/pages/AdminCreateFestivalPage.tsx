import FestivalCampaignEditor from "../components/festivals/FestivalCampaignEditor";
import { createEmptyFestivalCampaign } from "../../data/festivalThemes";
import { useFestivalCampaigns } from "../../hooks/useFestivalCampaign";
import type { FestivalCampaign } from "../../types/festival.types";

export default function AdminCreateFestivalPage() {
  const [, setCampaigns] = useFestivalCampaigns();
  const initialCampaign = createEmptyFestivalCampaign();

  const save = (campaign: FestivalCampaign) => {
    const next = {
      ...campaign,
      id: campaign.id || crypto.randomUUID(),
      createdAt: campaign.createdAt || new Date().toISOString(),
      demo: false,
    };
    setCampaigns((current) => [...current, next]);
  };

  return (
    <div className="admin-page festival-editor-page">
      <div className="admin-page-heading compact">
        <div>
          <span className="admin-kicker">MARKETING & CAMPAIGNS</span>
          <h1>Create festival campaign</h1>
          <p>Build a scoped, responsive campaign and preview every change before publishing.</p>
        </div>
      </div>
      <FestivalCampaignEditor initialCampaign={initialCampaign} onSave={save} />
    </div>
  );
}
