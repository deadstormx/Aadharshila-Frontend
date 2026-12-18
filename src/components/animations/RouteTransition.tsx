import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLayoutEffect, useRef } from "react";
import { useLocation, useOutlet } from "react-router";

const revealSelector = [
  ".about-story > *",
  ".mission > *",
  ".team-section > *",
  ".values-band > *",
  ".service-feature > *",
  ".detail-overview > *",
  ".detail-gallery > img",
  ".detail-notes > *",
  ".blog-page-hero > *",
  ".featured-blog > *",
  ".blog-index-heading > *",
  ".blog-card",
  ".contact-layout > *",
  ".blog-article-header > *",
  ".blog-article-hero",
  ".blog-reading-layout > *",
  // ".image-cta > img",
].join(",");

export default function RouteTransition() {
  const location = useLocation();
  const outlet = useOutlet();
  const routeRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const root = routeRef.current;
    if (!root || reducedMotion) return;

    const observed = new WeakSet<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("editorial-reveal-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const register = () => {
      root.querySelectorAll<HTMLElement>(revealSelector).forEach((element, index) => {
        if (observed.has(element)) return;
        observed.add(element);
        element.classList.add("editorial-reveal");
        element.style.setProperty("--reveal-order", String(index % 4));
        observer.observe(element);
      });
    };

    register();
    const mutationObserver = new MutationObserver(register);
    mutationObserver.observe(root, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [location.key, reducedMotion]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        ref={routeRef}
        key={location.pathname}
        className="route-stage"
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
        transition={{ duration: reducedMotion ? 0 : 0.48, ease: [0.22, 1, 0.36, 1] }}
      >
        {outlet}
      </motion.div>
    </AnimatePresence>
  );
}
