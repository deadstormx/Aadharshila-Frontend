import { useLocalStorage } from "../admin/hooks/useLocalStorage";
import {
  initialArchitecturalDesigns,
  initialCompanyStory,
  initialComparisons,
  initialConstructionProjects,
  initialOngoingProjects,
} from "../data/portfolioData";

export const portfolioStorageKeys = {
  construction: "aadharshila-completed-construction-projects",
  designs: "aadharshila-architectural-designs",
  ongoing: "aadharshila-ongoing-construction",
  comparisons: "aadharshila-design-reality-comparisons",
  story: "aadharshila-company-story",
} as const;

export const useConstructionProjects = () =>
  useLocalStorage(portfolioStorageKeys.construction, initialConstructionProjects);

export const useArchitecturalDesigns = () =>
  useLocalStorage(portfolioStorageKeys.designs, initialArchitecturalDesigns);

export const useOngoingProjects = () =>
  useLocalStorage(portfolioStorageKeys.ongoing, initialOngoingProjects);

export const useDesignRealityComparisons = () =>
  useLocalStorage(portfolioStorageKeys.comparisons, initialComparisons);

export const useCompanyStory = () =>
  useLocalStorage(portfolioStorageKeys.story, initialCompanyStory);
