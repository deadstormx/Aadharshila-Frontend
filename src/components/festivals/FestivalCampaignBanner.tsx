import type { CSSProperties } from "react";
import { Link } from "react-router";
import type { FestivalCampaign } from "../../types/festival.types";
import FestivalDecorations from "./FestivalDecorations";

interface FestivalCampaignBannerProps {
  campaign: FestivalCampaign;
  compact?: boolean;
  preview?: boolean;
}

export function getFestivalStyle(campaign: FestivalCampaign) {
  return {
    "--festival-primary": campaign.theme.primary,
    "--festival-secondary": campaign.theme.secondary,
    "--festival-accent": campaign.theme.accent,
    "--festival-background": campaign.theme.background,
    "--festival-heading": campaign.theme.heading,
    "--festival-body": campaign.theme.body,
    "--festival-button": campaign.theme.buttonBackground,
    "--festival-button-text": campaign.theme.buttonText,
    "--festival-border": campaign.theme.border,
    "--festival-overlay": campaign.overlayDarkness / 100,
    "--festival-height": `${campaign.bannerHeight}px`,
    "--festival-speed": `${campaign.animationSpeed}s`,
    "--festival-eyebrow-size": `${campaign.textSizes.eyebrow}px`,
    "--festival-heading-size": `${campaign.textSizes.heading}px`,
    "--festival-subtitle-size": `${campaign.textSizes.subtitle}px`,
    "--festival-description-size": `${campaign.textSizes.description}px`,
    "--festival-greeting-size": `${campaign.textSizes.greeting}px`,
    "--festival-footer-size": `${campaign.textSizes.footer}px`,
    "--festival-image-position": campaign.imagePosition,
    backgroundColor:
      campaign.backgroundMode === "colour"
        ? campaign.backgroundColour
        : campaign.theme.background,
  } as CSSProperties;
}

export default function FestivalCampaignBanner({
  campaign,
  compact = false,
  preview = false,
}: FestivalCampaignBannerProps) {
  const animationClass = `festival-animation-${campaign.animation}`;
  const positionClass = `festival-position-${campaign.contentPosition}`;
  const alignmentClass = `festival-align-${campaign.textAlignment}`;

  return (
    <section
      className={`festival-campaign-banner ${compact ? "is-compact" : ""} ${preview ? "is-preview" : ""} ${animationClass} ${positionClass} ${alignmentClass} ${campaign.decorations.borders ? "has-festival-border" : ""}`}
      style={getFestivalStyle(campaign)}
      aria-label={`${campaign.festivalName} campaign`}
    >
      {campaign.backgroundMode === "image" && campaign.desktopImage && (
        <picture className="festival-banner-media">
          {campaign.mobileImage && (
            <source media="(max-width: 767px)" srcSet={campaign.mobileImage} />
          )}
          <img src={campaign.desktopImage} alt="" />
        </picture>
      )}
      <span className="festival-banner-overlay" />
      <FestivalDecorations campaign={campaign} />
      <div className="festival-banner-content">
        <p className="festival-banner-eyebrow">{campaign.eyebrow}</p>
        <p className="festival-banner-greeting">{campaign.greetingMessage}</p>
        <h2>{campaign.mainHeading}</h2>
        {campaign.subtitle && <h3>{campaign.subtitle}</h3>}
        {campaign.description && <p className="festival-banner-description">{campaign.description}</p>}
        <div className="festival-banner-actions">
          {campaign.ctaText && (
            <Link to={campaign.ctaUrl || "/contact"} className="festival-button primary">
              {campaign.ctaText}
              <span>↗</span>
            </Link>
          )}
          {campaign.secondaryCtaText && (
            <Link
              to={campaign.secondaryCtaUrl || "/projects"}
              className="festival-button secondary"
            >
              {campaign.secondaryCtaText}
            </Link>
          )}
        </div>
        {campaign.footerMessage && (
          <p className="festival-banner-footer">{campaign.footerMessage}</p>
        )}
      </div>
    </section>
  );
}
