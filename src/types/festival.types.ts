export type FestivalStatus = "Draft" | "Scheduled" | "Active" | "Expired" | "Disabled";
export type FestivalCategory =
  | "Dashain"
  | "Tihar"
  | "Nepali New Year"
  | "English New Year"
  | "Holi"
  | "Teej"
  | "Chhath"
  | "Christmas"
  | "Custom Festival";
export type FestivalPlacement = "announcement" | "hero" | "banner";
export type FestivalAnimation = "fade" | "slide" | "reveal" | "zoom" | "none";
export type FestivalAlignment = "left" | "center" | "right";
export type FestivalViewport = "desktop" | "tablet" | "mobile";

export interface FestivalTheme {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  heading: string;
  body: string;
  buttonBackground: string;
  buttonText: string;
  border: string;
}

export interface FestivalTextSizes {
  eyebrow: number;
  heading: number;
  subtitle: number;
  description: number;
  greeting: number;
  footer: number;
}

export interface FestivalDecorations {
  patterns: boolean;
  motifs: boolean;
  animatedBackground: boolean;
  borders: boolean;
  illustrations: boolean;
}

export interface FestivalCampaign {
  id: string;
  festivalName: string;
  category: FestivalCategory;
  customFestivalName: string;
  year: number;
  status: FestivalStatus;
  campaignTitle: string;
  shortDescription: string;
  eyebrow: string;
  mainHeading: string;
  subtitle: string;
  description: string;
  greetingMessage: string;
  ctaText: string;
  ctaUrl: string;
  secondaryCtaText: string;
  secondaryCtaUrl: string;
  footerMessage: string;
  desktopImage: string;
  mobileImage: string;
  bannerHeight: number;
  imagePosition: string;
  backgroundMode: "image" | "colour";
  backgroundColour: string;
  overlayDarkness: number;
  textAlignment: FestivalAlignment;
  contentPosition: FestivalAlignment;
  textSizes: FestivalTextSizes;
  theme: FestivalTheme;
  decorations: FestivalDecorations;
  animation: FestivalAnimation;
  animationSpeed: number;
  placements: FestivalPlacement[];
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  enabled: boolean;
  priority: number;
  createdAt: string;
  updatedAt: string;
  demo: boolean;
}
