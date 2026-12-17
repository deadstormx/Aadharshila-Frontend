import Reveal from "../../components/animations/Reveal";
import { useServicesData } from "../../hooks/useCmsData";
import { useConstructionProjects, useOngoingProjects } from "../../hooks/usePortfolioContent";

export default function StatisticsSection() {
  const [constructionProjects] = useConstructionProjects();
  const [ongoingProjects] = useOngoingProjects();
  const [services] = useServicesData();

  const verifiedCompleted = constructionProjects.filter(
    (item) => item.publishStatus === "Published" && item.verified && item.images.length > 0,
  ).length;
  const verifiedOngoing = ongoingProjects.filter(
    (item) => item.publishStatus === "Published" && item.verified && item.images.length > 0,
  ).length;

  // Hide metrics band until verified construction records are published in the CMS.
  if (verifiedCompleted === 0 && verifiedOngoing === 0) return null;

  const publishedServices = services.filter((item) => item.publishStatus === "Published").length;

  const statistics = [
    { value: String(verifiedCompleted).padStart(2, "0"), label: "Completed Construction", note: "Verified projects" },
    { value: String(verifiedOngoing).padStart(2, "0"), label: "Ongoing Sites", note: "Active progress" },
    { value: String(publishedServices).padStart(2, "0"), label: "Core Disciplines", note: "Integrated services" },
    { value: "06", label: "Process Stages", note: "Concept to handover" },
  ];

  return (
    <section className="stats-section">
      <Reveal className="stats-grid">
        {statistics.map((item) => (
          <div className="stat" key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
            <small>{item.note}</small>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
