import { useMemo } from "react";
import courtyardImage from "../assets/images/courtyard.png";
import PageHero from "../components/common/PageHero";
import { useTeamData, useWebsiteContentData } from "../hooks/useCmsData";
import CompanyMeaningSection from "../sections/about/CompanyMeaningSection";

export default function AboutPage() {
  const [content] = useWebsiteContentData();
  const [team] = useTeamData();

  const values = useMemo(() => {
    const parsed = content.values
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
    return parsed.length > 0 ? parsed : ["Integrity", "Clarity", "Craft", "Responsibility"];
  }, [content.values]);

  const publishedTeam = useMemo(
    () =>
      [...team]
        .filter((member) => member.publishStatus === "Published")
        .sort((a, b) => a.order - b.order),
    [team],
  );

  return (
    <>
      <PageHero
        label="ABOUT AADHARSHILA"
        title={
          <>
            We build for
            <br />
            <em>what endures.</em>
          </>
        }
        text="A design and construction practice committed to creating considered, resilient spaces through one connected process."
      />
      <section className="about-story section">
        <div className="about-image-stack">
          <img
            src={courtyardImage}
            alt="Courtyard residence with mountain view"
            loading="lazy"
            decoding="async"
          />
          <span>ESTABLISHED IN NEPAL</span>
        </div>
        <div>
          <p className="eyebrow">OUR PHILOSOPHY / 01</p>
          <h2>
            Start with context.
            <br />
            Build with conviction.
          </h2>
          <p>{content.companyDescription}</p>
          <p>
            Our work responds to Nepal’s climate, craft, materials and ways of living—while pursuing
            the precision and performance expected of a contemporary international studio.
          </p>
        </div>
      </section>
      <section className="mission section">
        <div>
          <p className="eyebrow">MISSION</p>
          <h2>{content.mission}</h2>
        </div>
        <div>
          <p className="eyebrow">VISION</p>
          <h2>{content.vision}</h2>
        </div>
      </section>
      <CompanyMeaningSection />
      {publishedTeam.length > 0 && (
        <section className="team-section section">
          <div className="section-heading">
            <p className="eyebrow">THE PEOPLE / 02</p>
            <h2>A coordinated team, around one table.</h2>
          </div>
          <div className="team-grid">
            {publishedTeam.map((member, index) => (
              <div className="team-member" key={member.id}>
                <div className="team-placeholder">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <span>Portrait {String(index + 1).padStart(2, "0")}</span>
                  )}
                </div>
                <h3>{member.name}</h3>
                <p>{member.designation}</p>
              </div>
            ))}
          </div>
        </section>
      )}
      <section className="values-band">
        {values.map((value, index) => (
          <div key={value}>
            <span>0{index + 1}</span>
            <h3>{value}</h3>
          </div>
        ))}
      </section>
    </>
  );
}
