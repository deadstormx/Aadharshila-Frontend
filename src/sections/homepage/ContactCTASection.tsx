import mixedUseImage from "../../assets/images/mixed-use.png";
import Reveal from "../../components/animations/Reveal";
import ButtonLink from "../../components/common/ButtonLink";

export default function ContactCTASection() {
  return (
    <section className="image-cta">
      <img
        src={mixedUseImage}
        alt="Contemporary planted building in Kathmandu"
        loading="lazy"
        decoding="async"
      />
      <div />
      <Reveal className="image-cta-content">
        <p className="eyebrow">BEGIN A CONVERSATION</p>
        <h2>
          Have a Vision?
          <br />
          <em>Let's Build It Together.</em>
        </h2>
        <div>
          <ButtonLink to="/contact" light>
            Discuss Your Project
          </ButtonLink>
          <ButtonLink to="/contact" outline light>
            Contact Us
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
