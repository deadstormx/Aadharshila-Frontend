export type PortfolioPublishStatus = "Published" | "Draft";
export type ConstructionStage =
  | "Planning"
  | "Foundation"
  | "Structure"
  | "Brickwork"
  | "Roofing"
  | "Finishing"
  | "Completed";

export interface PortfolioImage {
  id: string;
  url: string;
  caption: string;
  isCover: boolean;
}

export interface ConstructionProject {
  id: string;
  slug: string;
  name: string;
  location: string;
  category: string;
  landArea: string;
  builtUpArea: string;
  floors: number;
  description: string;
  images: PortfolioImage[];
  completionDate: string;
  projectStatus: "Completed";
  publishStatus: PortfolioPublishStatus;
  featured: boolean;
  order: number;
  verified: boolean;
}

export interface ArchitecturalDesign {
  id: string;
  slug: string;
  name: string;
  category: string;
  landArea: string;
  plotDimensions: string;
  floors: number;
  concept: string;
  description: string;
  exteriorRenders: PortfolioImage[];
  floorPlans: PortfolioImage[];
  elevations: PortfolioImage[];
  roomDetails: string[];
  specifications: string[];
  publishStatus: PortfolioPublishStatus;
  featured: boolean;
  order: number;
}

export interface OngoingProject {
  id: string;
  slug: string;
  name: string;
  location: string;
  stage: ConstructionStage;
  progress: number;
  images: PortfolioImage[];
  latestUpdate: string;
  estimatedCompletion: string;
  publishStatus: PortfolioPublishStatus;
  order: number;
  verified: boolean;
}

export interface DesignRealityComparison {
  id: string;
  title: string;
  location: string;
  description: string;
  designImage: PortfolioImage;
  completedImage: PortfolioImage;
  projectSlug: string;
  publishStatus: PortfolioPublishStatus;
  order: number;
  verifiedPair: boolean;
  demonstration: boolean;
}

export interface CompanyStory {
  id: string;
  heading: string;
  introduction: string;
  philosophy: string;
  vision: string;
  values: string[];
  image: string;
  publishStatus: PortfolioPublishStatus;
}
