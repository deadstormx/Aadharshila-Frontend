import { festivalThemes } from "../../../data/festivalThemes";
import type { FestivalCampaign, FestivalTheme } from "../../../types/festival.types";

interface FestivalThemeEditorProps {
  campaign: FestivalCampaign;
  update: <K extends keyof FestivalCampaign>(key: K, value: FestivalCampaign[K]) => void;
}

const colourFields: Array<{ key: keyof FestivalTheme; label: string }> = [
  { key: "primary", label: "Primary festival colour" },
  { key: "secondary", label: "Secondary festival colour" },
  { key: "accent", label: "Accent colour" },
  { key: "background", label: "Background colour" },
  { key: "heading", label: "Heading colour" },
  { key: "body", label: "Body text colour" },
  { key: "buttonBackground", label: "Button background" },
  { key: "buttonText", label: "Button text colour" },
  { key: "border", label: "Border colour" },
];

export default function FestivalThemeEditor({
  campaign,
  update,
}: FestivalThemeEditorProps) {
  const setColour = (key: keyof FestivalTheme, value: string) => {
    update("theme", { ...campaign.theme, [key]: value, id: "custom", name: "Custom theme" });
  };

  return (
    <section className="admin-panel admin-form-section">
      <div className="admin-form-section-head">
        <span>04</span>
        <div>
          <h2>Festival theme</h2>
          <p>Scoped colours used only by this campaign.</p>
        </div>
      </div>
      <div className="festival-theme-presets">
        {festivalThemes.map((theme) => (
          <button
            type="button"
            key={theme.id}
            className={campaign.theme.id === theme.id ? "active" : ""}
            onClick={() => {
              update("theme", { ...theme });
              update("backgroundColour", theme.background);
            }}
          >
            <span>
              <i style={{ background: theme.primary }} />
              <i style={{ background: theme.secondary }} />
              <i style={{ background: theme.accent }} />
            </span>
            <strong>{theme.name}</strong>
          </button>
        ))}
      </div>
      <div className="festival-colour-grid">
        {colourFields.map((field) => (
          <label className="admin-field" key={field.key}>
            <span>{field.label}</span>
            <div className="festival-colour-input">
              <input
                type="color"
                value={campaign.theme[field.key]}
                onChange={(event) => setColour(field.key, event.target.value)}
              />
              <input
                value={campaign.theme[field.key]}
                onChange={(event) => setColour(field.key, event.target.value)}
                aria-label={`${field.label} HEX value`}
              />
            </div>
          </label>
        ))}
      </div>
    </section>
  );
}
