import Reveal from "../../components/animations/Reveal";
import ButtonLink from "../../components/common/ButtonLink";
import SectionHeading from "../../components/common/SectionHeading";
import ProjectGrid from "../../components/projects/ProjectGrid";

export default function FeaturedProjectsSection() {
  return (
    <section className="projects-section section">
      <Reveal>
        <SectionHeading
          label="SELECTED WORKS / 02"
          title="Spaces shaped with purpose. Structures built to last."
        />
        <ProjectGrid limit={4} />
        <div className="section-cta">
          <ButtonLink to="/projects">View All Projects</ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
