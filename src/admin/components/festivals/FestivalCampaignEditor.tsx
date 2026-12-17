import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { festivalCategories } from "../../../data/festivalThemes";
import { getCampaignWindow } from "../../../hooks/useFestivalCampaign";
import type {
  FestivalAnimation,
  FestivalCampaign,
  FestivalDecorations,
  FestivalPlacement,
  FestivalTextSizes,
} from "../../../types/festival.types";
import AdminModal from "../AdminModal";
import { notifyAdmin } from "../../utils/adminNotifications";
import FestivalBannerEditor from "./FestivalBannerEditor";
import FestivalPreview from "./FestivalPreview";
import FestivalScheduleEditor from "./FestivalScheduleEditor";
import FestivalThemeEditor from "./FestivalThemeEditor";

interface FestivalCampaignEditorProps {
  initialCampaign: FestivalCampaign;
  onSave: (campaign: FestivalCampaign) => void;
}

const textSizeFields: Array<{ key: keyof FestivalTextSizes; label: string; max: number }> = [
  { key: "eyebrow", label: "Eyebrow", max: 18 },
  { key: "heading", label: "Main heading", max: 84 },
  { key: "subtitle", label: "Subtitle", max: 36 },
  { key: "description", label: "Description", max: 24 },
  { key: "greeting", label: "Greeting", max: 28 },
  { key: "footer", label: "Footer message", max: 18 },
];

const decorationFields: Array<{ key: keyof FestivalDecorations; label: string; detail: string }> = [
  { key: "patterns", label: "Decorative patterns", detail: "Restrained geometric texture" },
  { key: "motifs", label: "Traditional motifs", detail: "Minimal corner linework" },
  { key: "animatedBackground", label: "Animated background", detail: "Slow ambient movement" },
  { key: "borders", label: "Decorative border", detail: "Fine campaign-colour frame" },
  { key: "illustrations", label: "Festival illustration", detail: "Architectural monogram treatment" },
];

const placementFields: Array<{ key: FestivalPlacement; label: string }> = [
  { key: "announcement", label: "Announcement bar above navbar" },
  { key: "hero", label: "Homepage hero accent" },
  { key: "banner", label: "Dedicated promotional banner" },
];

export default function FestivalCampaignEditor({
  initialCampaign,
  onSave,
}: FestivalCampaignEditorProps) {
  const [campaign, setCampaign] = useState<FestivalCampaign>(initialCampaign);
  const [publishOpen, setPublishOpen] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const navigate = useNavigate();

  const update = <K extends keyof FestivalCampaign>(key: K, value: FestivalCampaign[K]) => {
    setCampaign((current) => ({ ...current, [key]: value }));
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!campaign.festivalName.trim()) next.festivalName = "Festival name is required.";
    if (!campaign.campaignTitle.trim()) next.campaignTitle = "Campaign title is required.";
    if (!campaign.mainHeading.trim()) next.mainHeading = "Main heading is required.";
    if (!campaign.startDate || !campaign.endDate) next.schedule = "Start and end dates are required.";
    if (campaign.startDate && campaign.endDate && getCampaignWindow(campaign).end <= getCampaignWindow(campaign).start) {
      next.schedule = "The campaign end must be after its start.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const save = (status?: FestivalCampaign["status"]) => {
    if (!validate()) return;
    const updated: FestivalCampaign = {
      ...campaign,
      status: status ?? campaign.status,
      enabled: status === "Draft" ? false : campaign.enabled,
      updatedAt: new Date().toISOString(),
    };
    onSave(updated);
    notifyAdmin(`${updated.festivalName} campaign saved.`);
    navigate("/admin/festival-manager");
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    save();
  };

  const publish = () => {
    const { start } = getCampaignWindow(campaign);
    const status = start > new Date() ? "Scheduled" : "Active";
    setPublishOpen(false);
    if (!validate()) return;
    const published = {
      ...campaign,
      status,
      enabled: true,
      updatedAt: new Date().toISOString(),
    } satisfies FestivalCampaign;
    onSave(published);
    notifyAdmin(`${published.festivalName} campaign published.`);
    navigate("/admin/festival-manager");
  };

  const togglePlacement = (placement: FestivalPlacement) => {
    update(
      "placements",
      campaign.placements.includes(placement)
        ? campaign.placements.filter((item) => item !== placement)
        : [...campaign.placements, placement],
    );
  };

  return (
    <>
      <form className="festival-editor-layout" onSubmit={submit}>
        <div className="festival-editor-main">
          <section className="admin-panel admin-form-section">
            <div className="admin-form-section-head">
              <span>01</span>
              <div>
                <h2>Festival information</h2>
                <p>Campaign identity and editorial summary.</p>
              </div>
            </div>
            <div className="admin-form-grid">
              <label className="admin-field">
                <span>Festival preset</span>
                <select
                  value={campaign.category}
                  onChange={(event) => {
                    const category = event.target.value as FestivalCampaign["category"];
                    update("category", category);
                    if (category !== "Custom Festival") update("festivalName", category);
                  }}
                >
                  {festivalCategories.map((category) => <option key={category}>{category}</option>)}
                </select>
              </label>
              <label className="admin-field">
                <span>Campaign year</span>
                <input
                  type="number"
                  min="2020"
                  max="2100"
                  value={campaign.year}
                  onChange={(event) => update("year", Number(event.target.value))}
                />
              </label>
              <label className="admin-field">
                <span>Festival name *</span>
                <input value={campaign.festivalName} onChange={(event) => update("festivalName", event.target.value)} />
                {errors.festivalName && <small className="error">{errors.festivalName}</small>}
              </label>
              {campaign.category === "Custom Festival" && (
                <label className="admin-field">
                  <span>Custom festival label</span>
                  <input value={campaign.customFestivalName} onChange={(event) => update("customFestivalName", event.target.value)} />
                </label>
              )}
              <label className="admin-field span-2">
                <span>Campaign title *</span>
                <input value={campaign.campaignTitle} onChange={(event) => update("campaignTitle", event.target.value)} />
                {errors.campaignTitle && <small className="error">{errors.campaignTitle}</small>}
              </label>
              <label className="admin-field span-2">
                <span>Short description</span>
                <textarea rows={3} value={campaign.shortDescription} onChange={(event) => update("shortDescription", event.target.value)} />
              </label>
            </div>
          </section>

          <FestivalBannerEditor campaign={campaign} update={update} />

          <section className="admin-panel admin-form-section">
            <div className="admin-form-section-head">
              <span>03</span>
              <div>
                <h2>Campaign copy and typography</h2>
                <p>Every visible text element can be adjusted independently.</p>
              </div>
            </div>
            <div className="admin-form-grid">
              <label className="admin-field">
                <span>Small eyebrow text</span>
                <input value={campaign.eyebrow} onChange={(event) => update("eyebrow", event.target.value)} />
              </label>
              <label className="admin-field">
                <span>Greeting message</span>
                <input value={campaign.greetingMessage} onChange={(event) => update("greetingMessage", event.target.value)} />
              </label>
              <label className="admin-field span-2">
                <span>Main heading *</span>
                <textarea rows={2} value={campaign.mainHeading} onChange={(event) => update("mainHeading", event.target.value)} />
                {errors.mainHeading && <small className="error">{errors.mainHeading}</small>}
              </label>
              <label className="admin-field span-2">
                <span>Subtitle</span>
                <input value={campaign.subtitle} onChange={(event) => update("subtitle", event.target.value)} />
              </label>
              <label className="admin-field span-2">
                <span>Description</span>
                <textarea rows={4} value={campaign.description} onChange={(event) => update("description", event.target.value)} />
              </label>
              <label className="admin-field">
                <span>Primary CTA text</span>
                <input value={campaign.ctaText} onChange={(event) => update("ctaText", event.target.value)} />
              </label>
              <label className="admin-field">
                <span>Primary CTA destination</span>
                <input value={campaign.ctaUrl} onChange={(event) => update("ctaUrl", event.target.value)} />
              </label>
              <label className="admin-field">
                <span>Secondary CTA text</span>
                <input value={campaign.secondaryCtaText} onChange={(event) => update("secondaryCtaText", event.target.value)} />
              </label>
              <label className="admin-field">
                <span>Secondary CTA destination</span>
                <input value={campaign.secondaryCtaUrl} onChange={(event) => update("secondaryCtaUrl", event.target.value)} />
              </label>
              <label className="admin-field span-2">
                <span>Optional footer message</span>
                <input value={campaign.footerMessage} onChange={(event) => update("footerMessage", event.target.value)} />
              </label>
            </div>
            <div className="festival-size-grid">
              {textSizeFields.map((field) => (
                <label className="admin-field" key={field.key}>
                  <span>{field.label}: {campaign.textSizes[field.key]}px</span>
                  <input
                    type="range"
                    min="8"
                    max={field.max}
                    value={campaign.textSizes[field.key]}
                    onChange={(event) =>
                      update("textSizes", {
                        ...campaign.textSizes,
                        [field.key]: Number(event.target.value),
                      })
                    }
                  />
                </label>
              ))}
            </div>
          </section>

          <FestivalThemeEditor campaign={campaign} update={update} />

          <section className="admin-panel admin-form-section">
            <div className="admin-form-section-head">
              <span>05</span>
              <div>
                <h2>Decoration and animation</h2>
                <p>Premium, restrained campaign-specific visual treatments.</p>
              </div>
            </div>
            <div className="festival-option-grid">
              {decorationFields.map((field) => (
                <label className="admin-check-field" key={field.key}>
                  <input
                    type="checkbox"
                    checked={campaign.decorations[field.key]}
                    onChange={(event) =>
                      update("decorations", {
                        ...campaign.decorations,
                        [field.key]: event.target.checked,
                      })
                    }
                  />
                  <div>
                    <strong>{field.label}</strong>
                    <small>{field.detail}</small>
                  </div>
                </label>
              ))}
            </div>
            <div className="admin-form-grid festival-animation-fields">
              <label className="admin-field">
                <span>Entrance animation</span>
                <select value={campaign.animation} onChange={(event) => update("animation", event.target.value as FestivalAnimation)}>
                  <option value="fade">Fade In</option>
                  <option value="slide">Slide Up</option>
                  <option value="reveal">Image Reveal</option>
                  <option value="zoom">Subtle Zoom</option>
                  <option value="none">No Animation</option>
                </select>
              </label>
              <label className="admin-field">
                <span>Animation speed: {campaign.animationSpeed.toFixed(1)}s</span>
                <input type="range" min="0.3" max="2" step="0.1" value={campaign.animationSpeed} onChange={(event) => update("animationSpeed", Number(event.target.value))} />
              </label>
            </div>
          </section>

          <FestivalScheduleEditor campaign={campaign} update={update} />
          {errors.schedule && <p className="admin-form-error">{errors.schedule}</p>}

          <section className="admin-panel admin-form-section">
            <div className="admin-form-section-head">
              <span>07</span>
              <div>
                <h2>Public placements</h2>
                <p>Select one or multiple campaign locations.</p>
              </div>
            </div>
            <div className="festival-placement-grid">
              {placementFields.map((field) => (
                <label className="admin-check-field" key={field.key}>
                  <input type="checkbox" checked={campaign.placements.includes(field.key)} onChange={() => togglePlacement(field.key)} />
                  <strong>{field.label}</strong>
                </label>
              ))}
            </div>
          </section>
        </div>

        <aside className="festival-editor-side">
          <FestivalPreview campaign={campaign} />
          <section className="admin-panel festival-editor-actions">
            <button type="button" className="admin-button secondary" onClick={() => setCampaign(initialCampaign)}>
              Reset to original
            </button>
            <button type="button" className="admin-button secondary" onClick={() => save("Draft")}>
              Save as draft
            </button>
            <button type="submit" className="admin-button secondary">
              Save changes
            </button>
            <button type="button" className="admin-button primary" onClick={() => setPublishOpen(true)}>
              Publish campaign
            </button>
            <button type="button" className="festival-cancel-link" onClick={() => navigate("/admin/festival-manager")}>
              Cancel and return
            </button>
          </section>
        </aside>
      </form>

      <AdminModal
        open={publishOpen}
        title={`Publish ${campaign.festivalName}?`}
        description="The campaign will become eligible for its selected public placements during the configured schedule. Higher-priority overlapping campaigns take precedence."
        confirmLabel="Publish campaign"
        onClose={() => setPublishOpen(false)}
        onConfirm={publish}
      />
    </>
  );
}
