import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";
import Reveal from "../../components/animations/Reveal";
import { useTestimonialsData } from "../../hooks/useCmsData";

export default function TestimonialsSection() {
  const [testimonials] = useTestimonialsData();
  const [quote, setQuote] = useState<number>(0);
  const reducedMotion = useReducedMotion();

  const published = useMemo(
    () => testimonials.filter((item) => item.publishStatus === "Published"),
    [testimonials],
  );

  if (published.length === 0) return null;

  const activeIndex = quote % published.length;
  const current = published[activeIndex];

  return (
    <section className="testimonial-section section">
      <Reveal>
        <p className="eyebrow">CLIENT PERSPECTIVES / 06</p>
        <div className="quote-mark">“</div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.blockquote
            key={current.id}
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: reducedMotion ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            {current.feedback}
          </motion.blockquote>
        </AnimatePresence>
        <div className="quote-footer">
          <p>
            <strong>{current.clientName}</strong>
            <span>
              {current.verified
                ? `${current.projectType} • Verified client`
                : current.projectType}
            </span>
          </p>
          {published.length > 1 && (
            <div>
              <button
                onClick={() =>
                  setQuote((activeIndex - 1 + published.length) % published.length)
                }
                aria-label="Previous testimonial"
              >
                ←
              </button>
              <span>
                {activeIndex + 1} / {published.length}
              </span>
              <button
                onClick={() => setQuote((activeIndex + 1) % published.length)}
                aria-label="Next testimonial"
              >
                →
              </button>
            </div>
          )}
        </div>
      </Reveal>
    </section>
  );
}
