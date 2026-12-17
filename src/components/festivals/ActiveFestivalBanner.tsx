import { useActiveFestivalCampaign } from "../../hooks/useFestivalCampaign";
import FestivalCampaignBanner from "./FestivalCampaignBanner";

export default function ActiveFestivalBanner() {
  const campaign = useActiveFestivalCampaign();

  if (!campaign?.placements.includes("banner")) return null;
  return <FestivalCampaignBanner campaign={campaign} />;
}
