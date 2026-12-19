import courtyardImage from "../assets/images/courtyard.webp";
import heroImage from "../assets/images/hero.webp";
import mixedUseImage from "../assets/images/mixed-use.webp";
import residenceImage from "../assets/images/residence.webp";
import type { BlogAuthor, BlogPost } from "../types/blog.types";

export const BLOGS_STORAGE_KEY = "aadharshila-blog-posts";

export const blogAuthors: BlogAuthor[] = [
  {
    id: "author-studio",
    name: "Aadharshila Editorial",
    role: "Studio Journal",
    biography:
      "A shared editorial voice for architecture, engineering and construction perspectives.",
    image: "",
  },
  {
    id: "author-design",
    name: "Design Team",
    role: "Architecture & Planning",
    biography:
      "Notes from the design team on context, materials and the experience of space.",
    image: "",
  },
  {
    id: "author-site",
    name: "Site Team",
    role: "Construction & Delivery",
    biography:
      "Practical observations from planning, coordination and day-to-day construction.",
    image: "",
  },
];

const architectureBody = `
  <p class="article-lead">A good home begins long before its first wall is built. It begins with a careful reading of place: the movement of light, the direction of wind, the rhythm of the street and the way a family hopes to live.</p>
  <h2 id="begin-with-place">Begin with place, not an image</h2>
  <p>Architecture becomes more durable when it grows from its context rather than being applied to it. In Nepal, that context can include sharp seasonal changes, dense urban plots, sloping ground and strong local material traditions.</p>
  <p>Early design studies should test orientation, access and outdoor space together. A beautiful plan that ignores drainage, privacy or construction access will become difficult later.</p>
  <blockquote>“The most valuable design decisions are often the quiet ones: where morning light enters, how rain leaves the site and how one room meets another.”</blockquote>
  <h2 id="organise-everyday-life">Organise everyday life</h2>
  <p>A plan should support routines without becoming rigid. Consider the paths between entrance, kitchen, shared spaces and gardens. Think about how the home changes between a quiet weekday and a large family gathering.</p>
  <ul><li>Separate public and private thresholds clearly.</li><li>Use courtyards and terraces as real rooms, not leftover space.</li><li>Plan storage and services early.</li><li>Allow useful flexibility without creating anonymous rooms.</li></ul>
  <h2 id="material-and-time">Design for material and time</h2>
  <p>Materials carry both technical and emotional weight. Brick, stone, timber and concrete each weather differently. Their joints, edges and transitions matter as much as their broad surfaces.</p>
  <p>Choosing fewer materials and resolving them carefully often creates a calmer, more coherent home. It can also make maintenance and future repair more understandable.</p>
  <h3 id="a-practical-next-step">A practical next step</h3>
  <p>Before drawing a final plan, write a short brief describing five daily moments the home should support. This keeps design conversations grounded in lived experience rather than appearance alone.</p>
`;

export const blogsData: BlogPost[] = [
  {
    id: "blog-001",
    title: "Designing a Home That Belongs to Its Place",
    slug: "designing-a-home-that-belongs-to-its-place",
    subtitle: "A practical framework for turning climate, landscape and everyday rituals into architecture.",
    excerpt:
      "Why the strongest homes begin with context, careful observation and the patterns of daily life.",
    categoryId: "cat-architecture",
    authorId: "author-design",
    featuredImage: {
      url: courtyardImage,
      alt: "Contemporary brick and concrete courtyard opening toward the mountains",
      caption: "A courtyard can become an environmental and social centre for the home.",
    },
    featured: true,
    status: "Published",
    publishedAt: "2026-02-24",
    scheduledAt: "",
    updatedAt: "2026-02-24",
    readingTime: 7,
    keywords: ["contextual architecture", "home planning", "Nepal", "courtyard"],
    bodyHtml: architectureBody,
    inlineImages: [
      {
        url: residenceImage,
        alt: "Brick screen and concrete structure under mountain light",
        caption: "Material, structure and climate should be considered as one system.",
      },
    ],
    seo: {
      title: "Designing a Contextual Home in Nepal | Aadharshila Journal",
      metaDescription:
        "A practical perspective on planning a home around climate, place, materials and everyday life.",
      focusKeyword: "contextual home design Nepal",
      openGraphImage: courtyardImage,
      canonicalUrl: "",
    },
    demo: true,
  },
  {
    id: "blog-002",
    title: "Before Construction Begins: Six Decisions That Matter",
    slug: "before-construction-begins-six-decisions",
    subtitle: "Clear early decisions reduce uncertainty once work reaches the site.",
    excerpt:
      "A concise guide to scope, budget, documentation, responsibilities and site readiness.",
    categoryId: "cat-construction",
    authorId: "author-site",
    featuredImage: {
      url: residenceImage,
      alt: "Terracotta brick and concrete residential structure",
      caption: "Coordination before mobilisation protects time and design intent.",
    },
    featured: false,
    status: "Published",
    publishedAt: "2026-02-12",
    scheduledAt: "",
    updatedAt: "2026-02-15",
    readingTime: 6,
    keywords: ["construction planning", "budget", "site preparation"],
    bodyHtml: `<p class="article-lead">Construction becomes more predictable when scope, information and responsibilities are clear before mobilisation.</p><h2 id="define-the-scope">Define the scope</h2><p>Agree what is included, what remains provisional and who owns each decision.</p><h2 id="coordinate-information">Coordinate information</h2><p>Architectural, structural and services drawings should tell one consistent story.</p><ol><li>Confirm site access and storage.</li><li>Review the estimate against the latest drawings.</li><li>Set a communication and approval rhythm.</li></ol><blockquote>“A clear start is not about removing every unknown. It is about knowing how decisions will be made.”</blockquote><h2 id="protect-the-process">Protect the process</h2><p>Document changes, review samples and keep programme discussions visible to the full team.</p>`,
    inlineImages: [],
    seo: {
      title: "Six Decisions Before Construction Begins",
      metaDescription: "Six practical decisions that create a clearer construction process.",
      focusKeyword: "construction planning Nepal",
      openGraphImage: residenceImage,
      canonicalUrl: "",
    },
    demo: true,
  },
  {
    id: "blog-003",
    title: "The Quiet Value of a Courtyard",
    slug: "the-quiet-value-of-a-courtyard",
    subtitle: "More than an aesthetic gesture, a courtyard can organise climate, privacy and family life.",
    excerpt:
      "How an outdoor room can bring daylight, ventilation and a sense of calm to compact homes.",
    categoryId: "cat-home",
    authorId: "author-design",
    featuredImage: {
      url: heroImage,
      alt: "Hillside residence and terraced garden at dusk",
      caption: "Outdoor rooms can extend the useful life of a home.",
    },
    featured: false,
    status: "Published",
    publishedAt: "2026-01-29",
    scheduledAt: "",
    updatedAt: "2026-01-29",
    readingTime: 5,
    keywords: ["courtyard", "home design", "daylight", "ventilation"],
    bodyHtml: `<p class="article-lead">A courtyard is useful when it is treated as part of the plan rather than a gap inside it.</p><h2 id="light-and-air">Light and air</h2><p>Even a compact courtyard can create a second orientation for rooms and support cross ventilation.</p><h2 id="privacy-with-connection">Privacy with connection</h2><p>It allows family rooms to open outward without turning directly toward the street or neighbouring plots.</p><ul><li>Size it for useful occupation.</li><li>Consider shade through each season.</li><li>Resolve drainage as part of the architecture.</li></ul>`,
    inlineImages: [],
    seo: {
      title: "The Quiet Value of a Courtyard",
      metaDescription: "How courtyards support light, ventilation, privacy and daily life.",
      focusKeyword: "courtyard home design",
      openGraphImage: heroImage,
      canonicalUrl: "",
    },
    demo: true,
  },
  {
    id: "blog-004",
    title: "Brick, Concrete and the Character of Time",
    slug: "brick-concrete-and-the-character-of-time",
    subtitle: "Choosing materials for weathering, maintenance and a lasting sense of place.",
    excerpt:
      "A material palette is strongest when performance, craft and the passage of time are considered together.",
    categoryId: "cat-materials",
    authorId: "author-studio",
    featuredImage: {
      url: mixedUseImage,
      alt: "Contemporary planted building with terracotta screens",
      caption: "A restrained palette brings focus to craft and proportion.",
    },
    featured: false,
    status: "Published",
    publishedAt: "2026-01-16",
    scheduledAt: "",
    updatedAt: "2026-01-20",
    readingTime: 8,
    keywords: ["brick", "concrete", "materials", "weathering"],
    bodyHtml: `<p class="article-lead">Materials are not static finishes. They change through weather, touch, maintenance and repair.</p><h2 id="choose-with-time-in-mind">Choose with time in mind</h2><p>Ask how a surface will look after five monsoons, not only on handover day.</p><h2 id="detail-the-meeting">Detail the meeting</h2><p>The meeting between brick and concrete is where tolerance, water and workmanship become visible.</p><blockquote>“Durability is both a technical performance and a visual quality.”</blockquote>`,
    inlineImages: [],
    seo: {
      title: "Brick, Concrete and the Character of Time",
      metaDescription: "Considering material performance, craft and weathering in architecture.",
      focusKeyword: "building materials Nepal",
      openGraphImage: mixedUseImage,
      canonicalUrl: "",
    },
    demo: true,
  },
  {
    id: "blog-005",
    title: "A More Thoughtful Approach to Interior Light",
    slug: "a-more-thoughtful-approach-to-interior-light",
    subtitle: "Draft editorial content awaiting review.",
    excerpt: "A draft study of daylight, reflectance and atmosphere inside the home.",
    categoryId: "cat-interior",
    authorId: "author-design",
    featuredImage: { url: courtyardImage, alt: "Courtyard light", caption: "" },
    featured: false,
    status: "Draft",
    publishedAt: "",
    scheduledAt: "",
    updatedAt: "2026-03-03",
    readingTime: 4,
    keywords: ["interior light", "daylight"],
    bodyHtml: "<p>This demo article remains in draft and is not shown publicly.</p>",
    inlineImages: [],
    seo: { title: "", metaDescription: "", focusKeyword: "", openGraphImage: "", canonicalUrl: "" },
    demo: true,
  },
  {
    id: "blog-006",
    title: "Notes From the Studio: Spring",
    slug: "notes-from-the-studio-spring",
    subtitle: "A scheduled demo company update.",
    excerpt: "A short seasonal note from current design and construction work.",
    categoryId: "cat-company",
    authorId: "author-studio",
    featuredImage: { url: heroImage, alt: "Studio project at dusk", caption: "" },
    featured: false,
    status: "Scheduled",
    publishedAt: "",
    scheduledAt: "2027-04-10T09:00",
    updatedAt: "2026-03-05",
    readingTime: 3,
    keywords: ["studio update", "company news"],
    bodyHtml: "<p>This demo article is scheduled and is not shown publicly.</p>",
    inlineImages: [],
    seo: { title: "", metaDescription: "", focusKeyword: "", openGraphImage: "", canonicalUrl: "" },
    demo: true,
  },
];
