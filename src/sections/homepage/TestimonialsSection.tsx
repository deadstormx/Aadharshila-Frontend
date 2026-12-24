import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import type { AdminTestimonial } from "../../admin/types/admin.types";
import { useTestimonialsData } from "../../hooks/useCmsData";

export default function TestimonialsSection() {
  const [testimonials] = useTestimonialsData();
  const [selected, setSelected] = useState<AdminTestimonial | null>(null);

  const published = useMemo(
    () => testimonials.filter((item) => item.publishStatus === "Published"),
    [testimonials],
  );

  useEffect(() => {
    if (!selected) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected]);

  if (published.length === 0) return null;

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

      <div
        className={`voices-marquee${selected ? " is-paused" : ""}`}
        style={{ ["--duration" as string]: `${half.length * 9}s` }}
      >
        <div className="voices-track">
          {track.map((item, index) => {
            const original = index < half.length;
            return (
              <figure
                className="voice-card"
                key={`${item.id}-${index}`}
                role="button"
                tabIndex={original ? 0 : -1}
                aria-hidden={!original}
                aria-label={`Read ${item.clientName}'s full story`}
                onClick={() => setSelected(item)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelected(item);
                  }
                }}
              >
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
                <span className="voice-more">Read full story →</span>
              </figure>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="voice-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="voice-modal"
              role="dialog"
              aria-modal="true"
              aria-label={`${selected.clientName}'s testimonial`}
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <button className="voice-close" onClick={() => setSelected(null)} aria-label="Close">
                ×
              </button>

              <div className={`voice-portrait${selected.photoCutout ? " cutout" : ""}`}>
                {selected.photo ? (
                  <img src={selected.photo} alt={selected.clientName} />
                ) : (
                  <span>{selected.clientName.charAt(0)}</span>
                )}
              </div>

              <div className="voice-story">
                <span className="voice-big-mark" aria-hidden="true">“</span>
                <p className="voice-quote">{selected.feedback}</p>

                <div className="voice-person">
                  <h3>{selected.clientName}</h3>
                  {selected.verified && <span className="voice-verified">✓ Verified client</span>}

                  <dl>
                    {selected.location && (
                      <div>
                        <dt>Place</dt>
                        <dd>{selected.location}</dd>
                      </div>
                    )}
                    <div>
                      <dt>Project</dt>
                      <dd>{selected.projectType}</dd>
                    </div>
                  
                  </dl>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}