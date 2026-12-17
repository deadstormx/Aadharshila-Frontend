import PageHero from "../components/common/PageHero";
import ProjectGrid from "../components/projects/ProjectGrid";

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        label="PROJECT ARCHIVE"
        title={
          <>
            Work that belongs
            <br />
            to its <em>place.</em>
          </>
        }
        text="An evolving collection of residential, commercial and renewal work shaped around context, craft and long-term performance."
      />
      <section className="projects-page section">
        <ProjectGrid />
      </section>
    </>
  );
}
