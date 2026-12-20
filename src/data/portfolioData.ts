import courtyardImage from "../assets/images/courtyard.webp";
import residenceImage from "../assets/images/residence.webp";
import threeAanaConcept from "../assets/images/portfolio/three-aana-concept.webp";
import type {
  ArchitecturalDesign,
  CompanyStory,
  ConstructionProject,
  DesignRealityComparison,
  OngoingProject,
  PortfolioImage,
} from "../types/portfolio.types";

const image = (id: string, url: string, caption: string, isCover = false): PortfolioImage => ({
  id,
  url,
  caption,
  isCover,
});

export const initialConstructionProjects: ConstructionProject[] = [
  {
    id: "construction-demo-draft",
    slug: "verified-project-placeholder",
    name: "Verified project placeholder",
    location: "Location pending verification",
    category: "Residential",
    landArea: "To be confirmed",
    builtUpArea: "To be confirmed",
    floors: 2,
    description:
      "Draft-only demonstration record. Publish only after replacing it with verified project information and actual construction photography.",
    images: [],
    completionDate: "",
    projectStatus: "Completed",
    publishStatus: "Draft",
    featured: false,
    order: 1,
    verified: false,
  },
];

export const initialArchitecturalDesigns: ArchitecturalDesign[] = [
  {
    id: "design-three-aana-modern",
    slug: "3-aana-house-modern-living",
    name: "3 Aana House – Designed for Modern Living",
    category: "3 Aana House Designs",
    landArea: "3 Aana",
    plotDimensions: "Approx. 26 ft × 42 ft",
    floors: 3,
    concept:
      "A compact urban home organised vertically around daylight, privacy and flexible family living.",
    description:
      "This architectural concept uses a narrow footprint efficiently, placing social spaces at ground level, private rooms above and a planted terrace at the top. Warm brick, shaded glazing and deep balconies respond to Kathmandu’s light and climate.",
    exteriorRenders: [
      image(
        "three-aana-exterior",
        threeAanaConcept,
        "Exterior architectural visualization — concept only",
        true,
      ),
    ],
    floorPlans: [],
    elevations: [],
    roomDetails: [
      "Ground floor — entry, living, dining, kitchen, shared washroom and compact rear court",
      "First floor — primary bedroom, family lounge, bedroom and shared bathroom",
      "Second floor — flexible studio, guest room, utility zone and planted terrace",
    ],
    specifications: [
      "Reinforced concrete structural concept",
      "Passive shading and cross-ventilation strategy",
      "Exposed brick and charcoal render material palette",
      "Integrated balcony planting and screened openings",
    ],
    publishStatus: "Published",
    featured: true,
    order: 1,
  },
];

export const initialOngoingProjects: OngoingProject[] = [
  {
    id: "ongoing-demo-draft",
    slug: "ongoing-project-placeholder",
    name: "Ongoing project placeholder",
    location: "Location pending verification",
    stage: "Foundation",
    progress: 20,
    images: [],
    latestUpdate:
      "Draft-only demonstration. Replace with genuine site photographs and a verified progress update.",
    estimatedCompletion: "",
    publishStatus: "Draft",
    order: 1,
    verified: false,
  },
];

export const initialComparisons: DesignRealityComparison[] = [
  {
    id: "comparison-demonstration",
    title: "Vision to reality interaction demonstration",
    location: "Demonstration content — not a claimed company project",
    description:
      "This interface demonstration uses unrelated concept and architectural imagery to show how a verified design-to-build comparison will work. It does not represent the same property.",
    designImage: image(
      "comparison-design",
      threeAanaConcept,
      "Architectural concept visualization",
      true,
    ),
    completedImage: image(
      "comparison-built",
      courtyardImage,
      "Demonstration architectural photograph",
      true,
    ),
    projectSlug: "",
    publishStatus: "Published",
    order: 1,
    verifiedPair: false,
    demonstration: true,
  },
];

export const initialCompanyStory: CompanyStory = {
  id: "meaning-of-aadharshila",
  heading: "The Meaning Behind Aadharshila",
  introduction:
    "Aadharshila means foundation stone—the first element placed with intention, and the point from which everything enduring begins.",
  philosophy:
    "For us, a foundation is more than structure. It is trust between people, clarity in every decision and the confidence that careful work will continue to serve generations.",
  vision:
    "We aim to build lasting relationships alongside lasting spaces, bringing design, engineering and construction together around responsibility, strength and shared purpose.",
  values: ["Trust", "Strength", "Stability", "Lasting relationships"],
  image: residenceImage,
  publishStatus: "Published",
};
