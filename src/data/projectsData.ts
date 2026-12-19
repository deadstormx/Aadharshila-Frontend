import courtyardImage from "../assets/images/courtyard.webp";
import heroImage from "../assets/images/hero.webp";
import mixedUseImage from "../assets/images/mixed-use.webp";
import residenceImage from "../assets/images/residence.webp";
import type { Project } from "../types/project.types";

export const projects = [
  {
    slug: "courtyard-residence",
    name: "Courtyard Residence",
    location: "Kathmandu, Nepal",
    category: "Residential",
    status: "Completed",
    image: courtyardImage,
    ratio: "portrait",
    summary:
      "A calm family home organised around landscape, water and the changing Himalayan light.",
  },
  {
    slug: "ridge-house",
    name: "Ridge House",
    location: "Godavari, Nepal",
    category: "Residential",
    status: "Ongoing",
    image: heroImage,
    ratio: "wide",
    summary:
      "A grounded hillside retreat shaped by deep rooflines, stone terraces and expansive views.",
  },
  {
    slug: "brick-screen-house",
    name: "Brick Screen House",
    location: "Bhaktapur, Nepal",
    category: "Residential",
    status: "Ongoing",
    image: residenceImage,
    ratio: "landscape",
    summary:
      "A contemporary structure where local brick craft filters light, privacy and mountain air.",
  },
  {
    slug: "terrace-workplace",
    name: "Terrace Workplace",
    location: "Lalitpur, Nepal",
    category: "Commercial",
    status: "Completed",
    image: mixedUseImage,
    ratio: "square",
    summary:
      "A planted urban workplace balancing a warm material language with efficient planning.",
  },
  {
    slug: "heritage-courtyard",
    name: "Heritage Courtyard",
    location: "Patan, Nepal",
    category: "Renovation",
    status: "Ongoing",
    image: courtyardImage,
    ratio: "landscape",
    summary:
      "An imagined adaptive-reuse study connecting existing masonry with a precise new intervention.",
  },
  {
    slug: "garden-annex",
    name: "Garden Annex",
    location: "Kirtipur, Nepal",
    category: "Renovation",
    status: "Completed",
    image: residenceImage,
    ratio: "portrait",
    summary:
      "A compact addition designed to frame gardens, daylight and everyday family rituals.",
  },
] satisfies Project[];
