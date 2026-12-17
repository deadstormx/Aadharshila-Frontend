import courtyardImage from "../../assets/images/courtyard.png";
import heroImage from "../../assets/images/hero.png";
import mixedUseImage from "../../assets/images/mixed-use.png";
import residenceImage from "../../assets/images/residence.png";
import type {
  AdminInquiry,
  AdminProject,
  AdminService,
  AdminTestimonial,
  CompanySettings,
  DashboardActivity,
  ProgressUpdate,
  TeamMember,
  WebsiteContent,
} from "../types/admin.types";

export const adminProjects: AdminProject[] = [
  {
    id: "prj-001",
    title: "Courtyard Residence",
    slug: "courtyard-residence",
    shortDescription: "A quiet family home organised around landscape and changing light.",
    description:
      "A contextual residence using brick, concrete, water and landscape to create a calm sequence of spaces.",
    category: "Residential",
    location: "Kathmandu, Nepal",
    status: "Completed",
    completionDate: "2025-02-18",
    images: [
      { id: "img-001", url: courtyardImage, caption: "Courtyard overview", isCover: true },
      { id: "img-002", url: residenceImage, caption: "Material detail", isCover: false },
    ],
    featured: true,
    publishStatus: "Published",
    updatedAt: "2026-02-28",
    demo: true,
  },
  {
    id: "prj-002",
    title: "Ridge House",
    slug: "ridge-house",
    shortDescription: "A grounded hillside retreat framed by stone terraces.",
    description:
      "A warm contemporary home responding to its sloping site and long views across the valley.",
    category: "Residential",
    location: "Godavari, Nepal",
    status: "Ongoing",
    completionDate: "",
    images: [{ id: "img-003", url: heroImage, caption: "Dusk exterior", isCover: true }],
    featured: true,
    publishStatus: "Published",
    updatedAt: "2026-03-04",
    demo: true,
  },
  {
    id: "prj-003",
    title: "Terrace Workplace",
    slug: "terrace-workplace",
    shortDescription: "A planted urban workplace with a warm material language.",
    description:
      "A flexible commercial environment balancing operational needs, daylight and landscaped terraces.",
    category: "Commercial",
    location: "Lalitpur, Nepal",
    status: "Completed",
    completionDate: "2024-11-22",
    images: [{ id: "img-004", url: mixedUseImage, caption: "Street elevation", isCover: true }],
    featured: false,
    publishStatus: "Published",
    updatedAt: "2026-02-14",
    demo: true,
  },
  {
    id: "prj-004",
    title: "Heritage Courtyard",
    slug: "heritage-courtyard",
    shortDescription: "Adaptive reuse connecting existing masonry with a precise intervention.",
    description:
      "A sensitive renovation study preserving the character of an existing courtyard building.",
    category: "Renovation",
    location: "Patan, Nepal",
    status: "Ongoing",
    completionDate: "",
    images: [{ id: "img-005", url: residenceImage, caption: "Brick screen study", isCover: true }],
    featured: false,
    publishStatus: "Draft",
    updatedAt: "2026-03-02",
    demo: true,
  },
  {
    id: "prj-005",
    title: "Brick Screen House",
    slug: "brick-screen-house",
    shortDescription: "A contemporary structure where local brick craft filters light, privacy and mountain air.",
    description:
      "A contextual residence employing perforated local brickwork to temper afternoon glare, encourage natural cross-ventilation and establish privacy along a lively neighborhood edge.",
    category: "Residential",
    location: "Bhaktapur, Nepal",
    status: "Ongoing",
    completionDate: "",
    images: [{ id: "img-006", url: residenceImage, caption: "Brick facade detail", isCover: true }],
    featured: true,
    publishStatus: "Published",
    updatedAt: "2026-03-03",
    demo: true,
  },
  {
    id: "prj-006",
    title: "Garden Annex",
    slug: "garden-annex",
    shortDescription: "A compact addition designed to frame gardens, daylight and everyday family rituals.",
    description:
      "A quiet residential extension connecting an existing family home to its landscaped garden through timber-framed openings and lime-plastered walls.",
    category: "Renovation",
    location: "Kirtipur, Nepal",
    status: "Completed",
    completionDate: "2025-05-10",
    images: [{ id: "img-007", url: courtyardImage, caption: "Garden court", isCover: true }],
    featured: false,
    publishStatus: "Published",
    updatedAt: "2026-02-20",
    demo: true,
  },
];

export const progressUpdates: ProgressUpdate[] = [
  {
    id: "progress-001",
    projectId: "prj-002",
    title: "Structural frame complete",
    description: "Primary concrete frame and roof structure reviewed on site.",
    percentage: 68,
    updateDate: "2026-03-01",
    photos: [{ id: "progress-img-1", url: residenceImage, caption: "Structure", isCover: true }],
  },
  {
    id: "progress-002",
    projectId: "prj-004",
    title: "Existing fabric documentation",
    description: "Measured survey and material condition mapping completed.",
    percentage: 32,
    updateDate: "2026-02-25",
    photos: [],
  },
];

export const adminServices: AdminService[] = [
  { id: "svc-1", title: "Residential Construction", description: "End-to-end home construction grounded in careful detailing, honest materials and daily site stewardship.", image: residenceImage, order: 1, publishStatus: "Published", demo: true },
  { id: "svc-2", title: "Commercial Construction", description: "Durable, high-performing environments planned around the needs of people, operations and future growth.", image: mixedUseImage, order: 2, publishStatus: "Published", demo: true },
  { id: "svc-3", title: "Architectural Design", description: "Context-led design that translates your aspirations into spaces of clarity, comfort and lasting character.", image: courtyardImage, order: 3, publishStatus: "Published", demo: true },
  { id: "svc-4", title: "Structural Engineering", description: "Responsible structural thinking with an emphasis on safety, buildability and material efficiency.", image: heroImage, order: 4, publishStatus: "Published", demo: true },
  { id: "svc-5", title: "Renovation & Remodeling", description: "Thoughtful transformation of existing spaces while respecting what is valuable and improving how they work.", image: courtyardImage, order: 5, publishStatus: "Published", demo: true },
  { id: "svc-6", title: "Planning & Consultancy", description: "Clear early-stage guidance on scope, feasibility, budgets, approvals, sequencing and project risk.", image: mixedUseImage, order: 6, publishStatus: "Published", demo: true },
];

export const adminTestimonials: AdminTestimonial[] = [
  { id: "test-1", clientName: "Demo client", projectType: "Residential project", feedback: "Placeholder feedback for layout demonstration. Replace with a verified client review before publishing.", photo: "", publishStatus: "Draft", verified: false, demo: true },
  { id: "test-2", clientName: "Demo client", projectType: "Commercial project", feedback: "A second clearly marked demo testimonial showing the editorial review format.", photo: "", publishStatus: "Hidden", verified: false, demo: true },
];

export const adminInquiries: AdminInquiry[] = [
  { id: "inq-001", customerName: "Aarav Shrestha", email: "aarav@example.com", phone: "+977 98X XXX 120", service: "Residential Construction", location: "Budhanilkantha", budget: "NPR 1 crore+", message: "We are planning a three-bedroom family home on a sloping site and would like to discuss feasibility.", submittedAt: "2026-03-06", status: "New", demo: true },
  { id: "inq-002", customerName: "Nisha Karki", email: "nisha@example.com", phone: "+977 98X XXX 684", service: "Architectural Design", location: "Lalitpur", budget: "NPR 50 lakh – 1 crore", message: "Looking for a design partner for a compact mixed-use property.", submittedAt: "2026-03-05", status: "Contacted", demo: true },
  { id: "inq-003", customerName: "Samir Gurung", email: "samir@example.com", phone: "+977 98X XXX 442", service: "Renovation & Remodeling", location: "Bhaktapur", budget: "Prefer to discuss", message: "We want to adapt an existing brick house for multigenerational living.", submittedAt: "2026-03-02", status: "In Discussion", demo: true },
  { id: "inq-004", customerName: "Maya Rai", email: "maya@example.com", phone: "+977 98X XXX 938", service: "Planning & Consultancy", location: "Pokhara", budget: "Under NPR 50 lakh", message: "Requesting an early feasibility consultation for a small hospitality project.", submittedAt: "2026-02-27", status: "Completed", demo: true },
];

export const teamMembers: TeamMember[] = [
  { id: "team-1", name: "Principal Architect", designation: "Founder / Director", biography: "Editable demo biography for the practice founder.", image: "", order: 1, publishStatus: "Draft", demo: true },
  { id: "team-2", name: "Design Lead", designation: "Lead Architect", biography: "Editable demo biography for the architectural lead.", image: "", order: 2, publishStatus: "Hidden", demo: true },
  { id: "team-3", name: "Structural Engineer", designation: "Structural Engineer", biography: "Editable demo biography for the engineering lead.", image: "", order: 3, publishStatus: "Hidden", demo: true },
  { id: "team-4", name: "Project Manager", designation: "Project Manager", biography: "Editable demo biography for site coordination.", image: "", order: 4, publishStatus: "Hidden", demo: true },
];

export const dashboardActivities: DashboardActivity[] = [
  { id: "act-1", title: "Ridge House updated", detail: "Progress changed to 68%", time: "2 hours ago", type: "project" },
  { id: "act-2", title: "New project inquiry", detail: "Residential Construction", time: "5 hours ago", type: "inquiry" },
  { id: "act-3", title: "Homepage content saved", detail: "Hero description updated", time: "Yesterday", type: "content" },
  { id: "act-4", title: "Heritage Courtyard", detail: "Saved as draft", time: "2 days ago", type: "project" },
];

export const initialWebsiteContent: WebsiteContent = {
  heroHeading: "Building Foundations. Creating Futures.",
  heroDescription: "Thoughtfully designed spaces. Carefully engineered structures. Built around your vision.",
  heroImage,
  heroCta: "Explore Our Projects",
  introHeading: "More Than Construction. A Foundation for Generations.",
  introDescription:
    "Aadharshila brings design, engineering and construction into one thoughtful process. We believe enduring spaces begin with careful listening and are realised through rigorous planning, skilled execution and transparent collaboration.",
  featuredProjectIds: ["prj-001", "prj-002", "prj-003", "prj-005"],
  companyDescription:
    "Aadharshila means foundation. For us, that foundation is as much about trust and shared understanding as concrete and steel. We bring architecture, engineering and construction together so that ideas remain clear from concept to completion.",
  mission: "To make good building a clear, collaborative and accountable experience.",
  vision: "To help shape a more thoughtful, resilient built environment across Nepal.",
  values: "Integrity, Clarity, Craft, Responsibility",
  phone: "",
  email: "",
  address: "Nepal",
  mapsUrl: "",
  instagram: "https://www.instagram.com/aadharshila.construction/",
  facebook: "",
};

export const initialCompanySettings: CompanySettings = {
  companyName: "Aadharshila Construction",
  logo: "",
  tagline: "Architecture, Engineering & Construction",
  registration: "",
  phone: "",
  email: "",
  address: "Nepal",
  instagram: "https://www.instagram.com/aadharshila.construction/",
  facebook: "",
  metaTitle: "Aadharshila Construction | Nepal",
  metaDescription: "Thoughtful architecture, engineering and construction in Nepal.",
  adminName: "Demo Admin",
  adminEmail: "",
};
