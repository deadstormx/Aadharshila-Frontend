import { useState } from "react";
import { Link } from "react-router";
import { useActiveFestivalCampaign } from "../../hooks/useFestivalCampaign";
import { getFestivalStyle } from "./FestivalCampaignBanner";

function isDismissedInStorage(campaignId: string): boolean {
  try {
    return window.localStorage.getItem(`festival-dismissed-${campaignId}`) === "true";
  } catch {
    return false;
  }
}

export default function FestivalAnnouncementBar() {
  const campaign = useActiveFestivalCampaign();
  const [dismissedIds, setDismissedIds] = useState<Record<string, boolean>>({});
  const visible = campaign?.placements.includes("announcement") ?? false;

  if (!campaign || !visible) return null;

  const isDismissed = dismissedIds[campaign.id] ?? isDismissedInStorage(campaign.id);
  if (isDismissed) return null;

  const dismiss = () => {
    try {
      window.localStorage.setItem(`festival-dismissed-${campaign.id}`, "true");
    } catch {
      // Ignore storage failures so dismissal still applies in memory.
    }
    setDismissedIds((current) => ({ ...current, [campaign.id]: true }));
  };

  return (
    <aside className="festival-announcement" style={getFestivalStyle(campaign)}>
      <span className="festival-announcement-mark" aria-hidden="true" />
      <p>
        <strong>{campaign.greetingMessage}</strong>
        {campaign.shortDescription && <span>{campaign.shortDescription}</span>}
      </p>
      {campaign.ctaText && <Link to={campaign.ctaUrl || "/contact"}>{campaign.ctaText} →</Link>}
      <button onClick={dismiss} aria-label="Dismiss festival announcement">
        ×
      </button>
    </aside>
  );
}
