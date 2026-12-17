import Reveal from "../../components/animations/Reveal";

const principles = [
  "Quality Materials",
  "Experienced Professionals",
  "Transparent Communication",
  "Thoughtful Planning",
  "Reliable Project Execution",
  "Customer-Focused Approach",
];

export default function WhyChooseUsSection() {
  return (
    <section className="why-section section">
      <Reveal>
        <div className="why-grid">
          <div>
            <p className="eyebrow clay">WHY AADHARSHILA / 05</p>
            <h2>
              Built on clarity.
              <br />
              Measured by care.
            </h2>
            <p className="why-copy">
              The strongest projects are not only well made. They are well communicated,
              responsibly planned and thoughtfully resolved at every scale.
            </p>
          </div>
          <div className="principles">
            {principles.map((item, index) => (
              <div key={item}>
                <span>0{index + 1}</span>
                <h3>{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
