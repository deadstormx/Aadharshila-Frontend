import { Link } from "react-router";
import { useActiveFestivalCampaign } from "../../hooks/useFestivalCampaign";
import FestivalDecorations from "./FestivalDecorations";
import { getFestivalStyle } from "./FestivalCampaignBanner";

export default function FestivalHeroAccent() {
  const campaign = useActiveFestivalCampaign();

  if (!campaign?.placements.includes("hero")) return null;

  return (
    <aside
      className={`festival-hero-accent festival-animation-${campaign.animation}`}
      style={getFestivalStyle(campaign)}
    >
      <FestivalDecorations campaign={campaign} />
      <span>{campaign.eyebrow}</span>
      <strong>{campaign.greetingMessage}</strong>
      <p>{campaign.campaignTitle}</p>
      {campaign.ctaText && <Link to={campaign.ctaUrl || "/contact"}>{campaign.ctaText} →</Link>}
    </aside>
  );
}
