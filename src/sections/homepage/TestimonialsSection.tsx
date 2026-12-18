import { useMemo } from "react";
import { useTestimonialsData } from "../../hooks/useCmsData";

export default function TestimonialsSection() {
  const [testimonials] = useTestimonialsData();

  const published = useMemo(
    () => testimonials.filter((item) => item.publishStatus === "Published"),
    [testimonials],
  );

  if (published.length === 0) return null;

  // Repeat short lists so the loop never shows a gap, then double it for a seamless restart
  const half = Array.from({ length: Math.ceil(6 / published.length) }, () => published).flat();
  const track = [...half, ...half];

  return (
    <section className="voices">
      <div className="voices-heading">
        <p className="eyebrow">CLIENT PERSPECTIVES</p>
        <h2>
          Words from the people <em>we've built for.</em>
        </h2>
      </div>

      <div className="voices-marquee" style={{ ["--duration" as string]: `${half.length * 9}s` }}>
        <div className="voices-track">
          {track.map((item, index) => (
            <figure className="voice-card" key={`${item.id}-${index}`} aria-hidden={index >= half.length}>
              <span className="voice-mark" aria-hidden="true">“</span>
              <blockquote>{item.feedback}</blockquote>
              <figcaption>
                <span className="voice-avatar">
                  {item.photo ? (
                    <img src={item.photo} alt="" loading="lazy" decoding="async" />
                  ) : (
                    item.clientName.charAt(0)
                  )}
                </span>
                <span>
                  <strong>{item.clientName}</strong>
                  <small>
                    {item.projectType}
                    {item.verified ? " · Verified client" : ""}
                  </small>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}