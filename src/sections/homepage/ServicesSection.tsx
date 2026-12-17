import Reveal from "../../components/animations/Reveal";
import SectionHeading from "../../components/common/SectionHeading";
import ServicesList from "../../components/services/ServicesList";

export default function ServicesSection() {
  return (
    <section className="services-section section">
      <Reveal>
        <div className="split-heading">
          <SectionHeading label="EXPERTISE / 03" title="From first line to final detail." />
          <p>
            A connected practice for every stage of building—reducing uncertainty, protecting
            intent and keeping the work accountable.
          </p>
        </div>
        <ServicesList />
      </Reveal>
    </section>
  );
}
