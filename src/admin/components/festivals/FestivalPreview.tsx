import { useState } from "react";
import FestivalCampaignBanner from "../../../components/festivals/FestivalCampaignBanner";
import type { FestivalCampaign, FestivalViewport } from "../../../types/festival.types";

interface FestivalPreviewProps {
  campaign: FestivalCampaign;
}

const viewports: Array<{ value: FestivalViewport; label: string }> = [
  { value: "desktop", label: "Desktop" },
  { value: "tablet", label: "Tablet" },
  { value: "mobile", label: "Mobile" },
];

export default function FestivalPreview({ campaign }: FestivalPreviewProps) {
  const [viewport, setViewport] = useState<FestivalViewport>("desktop");

  return (
    <section className="admin-panel festival-preview-panel">
      <div className="festival-preview-head">
        <div>
          <span className="admin-kicker">LIVE PREVIEW</span>
          <h2>Campaign banner</h2>
        </div>
        <div className="festival-device-tabs" aria-label="Preview device">
          {viewports.map((item) => (
            <button
              type="button"
              key={item.value}
              className={viewport === item.value ? "active" : ""}
              onClick={() => setViewport(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <div className="festival-preview-canvas">
        <div className={`festival-preview-frame is-${viewport}`}>
          <FestivalCampaignBanner campaign={campaign} compact preview />
        </div>
      </div>
      <p className="festival-preview-note">
        Preview scales the selected viewport to fit the editor. Published campaigns remain
        responsive on the public site.
      </p>
    </section>
  );
}
