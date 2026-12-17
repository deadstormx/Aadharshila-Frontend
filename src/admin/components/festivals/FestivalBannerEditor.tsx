import type { ChangeEvent } from "react";
import type { FestivalCampaign } from "../../../types/festival.types";

interface FestivalBannerEditorProps {
  campaign: FestivalCampaign;
  update: <K extends keyof FestivalCampaign>(key: K, value: FestivalCampaign[K]) => void;
}

export default function FestivalBannerEditor({
  campaign,
  update,
}: FestivalBannerEditorProps) {
  const upload = (
    event: ChangeEvent<HTMLInputElement>,
    key: "desktopImage" | "mobileImage",
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") update(key, reader.result);
    };
    reader.readAsDataURL(file);
    event.target.value = "";
  };

  return (
    <section className="admin-panel admin-form-section">
      <div className="admin-form-section-head">
        <span>02</span>
        <div>
          <h2>Banner customization</h2>
          <p>Media, proportions, overlay and content positioning.</p>
        </div>
      </div>
      <div className="festival-upload-grid">
        {(["desktopImage", "mobileImage"] as const).map((key) => (
          <div className="festival-upload-card" key={key}>
            <div>
              {campaign[key] ? (
                <img src={campaign[key]} alt={`${key === "desktopImage" ? "Desktop" : "Mobile"} preview`} />
              ) : (
                <span>No image selected</span>
              )}
            </div>
            <label>
              <input type="file" accept="image/*" onChange={(event) => upload(event, key)} />
              Upload {key === "desktopImage" ? "desktop" : "mobile"} image
            </label>
            {campaign[key] && (
              <button type="button" onClick={() => update(key, "")}>
                Remove
              </button>
            )}
          </div>
        ))}
      </div>
      <div className="admin-form-grid">
        <label className="admin-field">
          <span>Background source</span>
          <select
            value={campaign.backgroundMode}
            onChange={(event) =>
              update("backgroundMode", event.target.value as FestivalCampaign["backgroundMode"])
            }
          >
            <option value="image">Background image</option>
            <option value="colour">Background colour</option>
          </select>
        </label>
        <label className="admin-field">
          <span>Background colour</span>
          <div className="festival-colour-input">
            <input
              type="color"
              value={campaign.backgroundColour}
              onChange={(event) => update("backgroundColour", event.target.value)}
            />
            <input
              value={campaign.backgroundColour}
              onChange={(event) => update("backgroundColour", event.target.value)}
            />
          </div>
        </label>
        <label className="admin-field">
          <span>Banner height: {campaign.bannerHeight}px</span>
          <input
            type="range"
            min="320"
            max="760"
            step="10"
            value={campaign.bannerHeight}
            onChange={(event) => update("bannerHeight", Number(event.target.value))}
          />
        </label>
        <label className="admin-field">
          <span>Overlay darkness: {campaign.overlayDarkness}%</span>
          <input
            type="range"
            min="0"
            max="85"
            value={campaign.overlayDarkness}
            onChange={(event) => update("overlayDarkness", Number(event.target.value))}
          />
        </label>
        <label className="admin-field">
          <span>Image positioning</span>
          <select value={campaign.imagePosition} onChange={(event) => update("imagePosition", event.target.value)}>
            <option value="center center">Centre</option>
            <option value="center top">Top</option>
            <option value="center bottom">Bottom</option>
            <option value="left center">Left</option>
            <option value="right center">Right</option>
          </select>
        </label>
        <label className="admin-field">
          <span>Content position</span>
          <select
            value={campaign.contentPosition}
            onChange={(event) =>
              update("contentPosition", event.target.value as FestivalCampaign["contentPosition"])
            }
          >
            <option value="left">Left</option>
            <option value="center">Centre</option>
            <option value="right">Right</option>
          </select>
        </label>
        <label className="admin-field">
          <span>Text alignment</span>
          <select
            value={campaign.textAlignment}
            onChange={(event) =>
              update("textAlignment", event.target.value as FestivalCampaign["textAlignment"])
            }
          >
            <option value="left">Left</option>
            <option value="center">Centre</option>
            <option value="right">Right</option>
          </select>
        </label>
      </div>
    </section>
  );
}
