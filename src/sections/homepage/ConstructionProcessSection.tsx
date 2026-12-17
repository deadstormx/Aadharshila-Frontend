import Reveal from "../../components/animations/Reveal";
import SectionHeading from "../../components/common/SectionHeading";
import { constructionProcess } from "../../data/servicesData";

export default function ConstructionProcessSection() {
  return (
    <section className="process-section">
      <Reveal>
        <div className="process-head">
          <SectionHeading
            label="THE PROCESS / 04"
            title="One clear path. Six considered stages."
          />
          <p>
            Each milestone is visible. Every decision is documented. Your vision stays central from
            the first conversation to handover.
          </p>
        </div>
        <div className="timeline">
          {constructionProcess.map((item, index) => (
            <div className="timeline-step" key={item}>
              <span>0{index + 1}</span>
              <i />
              <h3>{item}</h3>
              <p>
                {index === 0
                  ? "We listen, define priorities and establish a practical brief."
                  : "A coordinated phase built on the decisions made before it."}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
