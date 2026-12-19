import { Link } from "react-router";
import courtyardImage from "../../assets/images/courtyard.webp";
import Reveal from "../../components/animations/Reveal";
import Arrow from "../../components/common/Arrow";
import { useWebsiteContentData } from "../../hooks/useCmsData";

export default function IntroductionSection() {
  const [content] = useWebsiteContentData();
  const isDefaultHeading =
    content.introHeading.trim() === "More Than Construction. A Foundation for Generations.";

  return (
    <section id="introduction" className="intro section">
      <Reveal className="intro-grid">
        <div>
          <p className="eyebrow">OUR FOUNDATION / 01</p>
          {isDefaultHeading ? (
            <h2>
              More Than Construction.
              <br />A Foundation for <em>Generations.</em>
            </h2>
          ) : (
            <h2>{content.introHeading}</h2>
          )}
        </div>
        <div className="intro-copy">
          <p>{content.introDescription}</p>
          <Link to="/about" className="text-link">
            Discover our approach <Arrow />
          </Link>
        </div>
        <figure className="intro-image">
          <img
            src={courtyardImage}
            alt="Modern brick and concrete courtyard architecture"
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            <span>Context before convention</span>
            <span>Designed for Nepal</span>
          </figcaption>
        </figure>
        <p className="vertical-note">BUILT WITH PURPOSE • DESIGNED FOR LIFE</p>
      </Reveal>
    </section>
  );
}
