import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";
import { Link } from "react-router";
import { useServicesData } from "../../hooks/useCmsData";
import type { ServicesListProps } from "../../types/service.types";
import Arrow from "../common/Arrow";

const MotionLink = motion.create(Link);

export default function ServicesList({ compact = false }: ServicesListProps) {
  const reducedMotion = useReducedMotion();
  const [adminServices] = useServicesData();

  const publishedServices = useMemo(
    () =>
      [...adminServices]
        .filter((service) => service.publishStatus === "Published")
        .sort((a, b) => a.order - b.order),
    [adminServices],
  );

  if (publishedServices.length === 0) {
    return (
      <div className="portfolio-public-empty">
        <span>SERVICES</span>
        <h2>Services are currently being updated.</h2>
        <p>Publish services from the admin workspace to display them here.</p>
      </div>
    );
  }

  return (
    <motion.div
      className={`services-list ${compact ? "compact" : ""}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: reducedMotion ? 0 : 0.07 } },
      }}
    >
      {publishedServices.map((service, index) => (
        <MotionLink
          to={`/services#service-${index + 1}`}
          className="service-row"
          key={service.id}
          variants={{
            hidden: reducedMotion ? { opacity: 1 } : { opacity: 0, x: -24 },
            visible: {
              opacity: 1,
              x: 0,
              transition: { duration: reducedMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] },
            },
          }}
        >
          <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
          <h3>{service.title}</h3>
          {!compact && <p>{service.description}</p>}
          <span className="learn">
            Learn more <Arrow />
          </span>
        </MotionLink>
      ))}
    </motion.div>
  );
}
