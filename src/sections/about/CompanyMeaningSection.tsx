import Reveal from "../../components/animations/Reveal";
import { useCompanyStory } from "../../hooks/usePortfolioContent";

export default function CompanyMeaningSection() {
  const [story] = useCompanyStory();

  if (story.publishStatus !== "Published") return null;

  return (
    <section className="company-meaning section">
      <Reveal className="company-meaning-grid">
        <div className="company-meaning-image">
          <img src={story.image} alt="Architectural foundation and material detail" />
          <span>AADHARSHILA / FOUNDATION STONE</span>
        </div>
        <div className="company-meaning-copy">
          <p className="eyebrow clay">OUR NAME / OUR PROMISE</p>
          <h2>{story.heading}</h2>
          <p className="company-meaning-lead">{story.introduction}</p>
          <p>{story.philosophy}</p>
          <p>{story.vision}</p>
          <div>
            {story.values.map((value, index) => (
              <span key={value}>0{index + 1} — {value}</span>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
