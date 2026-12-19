import { useMemo } from "react";
import courtyardImage from "../assets/images/courtyard.webp";
import mixedUseImage from "../assets/images/mixed-use.webp";
import residenceImage from "../assets/images/residence.webp";
import ButtonLink from "../components/common/ButtonLink";
import PageHero from "../components/common/PageHero";
import { useServicesData } from "../hooks/useCmsData";

const serviceImages = [residenceImage, mixedUseImage, courtyardImage];

export default function ServicesPage() {
  const [adminServices] = useServicesData();

  const publishedServices = useMemo(
    () =>
      [...adminServices]
        .filter((service) => service.publishStatus === "Published")
        .sort((a, b) => a.order - b.order),
    [adminServices],
  );

  return (
    <>
      <PageHero
        label="OUR SERVICES"
        title={
          <>
            One team.
            <br />
            <em>Every stage.</em>
          </>
        }
        text="Integrated expertise from initial feasibility to detailed design, construction and final handover."
      />
      <section className="service-page-list section">
        {publishedServices.length > 0 ? (
          publishedServices.map((service, index) => (
            <article id={`service-${index + 1}`} className="service-feature" key={service.id}>
              <div className="service-feature-image">
                <img
                  src={service.image || serviceImages[index % serviceImages.length]}
                  alt={`${service.title} supporting architectural view`}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div>
                <p className="eyebrow">SERVICE {String(index + 1).padStart(2, "0")}</p>
                <h2>{service.title}</h2>
                <p>{service.description}</p>
                <h3>What this can include</h3>
                <ul>
                  <li>Project-specific scope and feasibility guidance</li>
                  <li>Coordinated planning, documentation and review</li>
                  <li>Clear communication through each key milestone</li>
                </ul>
                <ButtonLink to="/contact">Discuss this service</ButtonLink>
              </div>
            </article>
          ))
        ) : (
          <div className="portfolio-public-empty">
            <span>SERVICES</span>
            <h2>Services are currently being updated.</h2>
            <p>Publish services from the admin workspace to display them here.</p>
          </div>
        )}
      </section>
    </>
  );
}
