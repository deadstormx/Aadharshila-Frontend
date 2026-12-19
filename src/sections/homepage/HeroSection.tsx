import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import defaultHeroImage from "../../assets/images/hero.webp";
import ButtonLink from "../../components/common/ButtonLink";
import FestivalHeroAccent from "../../components/festivals/FestivalHeroAccent";
import { useWebsiteContentData } from "../../hooks/useCmsData";

function splitHeroHeading(heading: string): [string, string?] {
  const trimmed = heading.trim();
  if (!trimmed) return ["Building Foundations.", "Creating Futures."];
  if (trimmed.includes("\n")) {
    const [first, ...rest] = trimmed.split("\n").filter(Boolean);
    return [first, rest.join(" ") || undefined];
  }
  const sentenceBreak = trimmed.indexOf(". ");
  if (sentenceBreak > 0 && sentenceBreak < trimmed.length - 2) {
    return [trimmed.slice(0, sentenceBreak + 1), trimmed.slice(sentenceBreak + 2)];
  }
  return [trimmed];
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [content] = useWebsiteContentData();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", reducedMotion ? "0%" : "7%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", reducedMotion ? "0%" : "10%"]);
  const ease = [0.22, 1, 0.36, 1] as const;

  const [lineOne, lineTwo] = splitHeroHeading(content.heroHeading);

  return (
    <section ref={sectionRef} className="hero">
      <motion.img
        src={content.heroImage || defaultHeroImage}
        alt="Contemporary hillside residence in Nepal at dusk"
        initial={reducedMotion ? false : { opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reducedMotion ? 0 : 1.8, ease }}
        style={{ y: imageY }}
      />
      <div className="hero-shade" />
      <FestivalHeroAccent />
      <motion.div className="hero-content" style={{ y: contentY }}>
        <motion.p
          className="eyebrow hero-eyebrow"
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.75, delay: 0.25, ease }}
        >
          ARCHITECTURE <i /> ENGINEERING <i /> CONSTRUCTION
        </motion.p>
        <h1>
          <motion.span
            initial={reducedMotion ? false : { opacity: 0, y: 44, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
            transition={{ duration: reducedMotion ? 0 : 1, delay: 0.32, ease }}
          >
            {lineOne}
          </motion.span>
          {lineTwo && (
            <motion.span
              initial={reducedMotion ? false : { opacity: 0, y: 44, clipPath: "inset(0 0 100% 0)" }}
              animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
              transition={{ duration: reducedMotion ? 0 : 1, delay: 0.44, ease }}
            >
              {lineTwo}
            </motion.span>
          )}
        </h1>
        <motion.div
          className="hero-bottom"
          initial={reducedMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.85, delay: 0.62, ease }}
        >
          <p>{content.heroDescription}</p>
          <div className="hero-actions">
            <ButtonLink to="/projects" light>
              {content.heroCta || "Explore Our Projects"}
            </ButtonLink>
            <ButtonLink to="/contact" outline light>
              Start Your Project
            </ButtonLink>
          </div>
        </motion.div>
      </motion.div>
      <a href="#introduction" className="scroll-cue" aria-label="Scroll to introduction">
        <span>SCROLL TO DISCOVER</span>
        <i />
      </a>
    </section>
  );
}
