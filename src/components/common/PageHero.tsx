import { motion, useReducedMotion } from "framer-motion";
import type { ContentHeadingProps } from "../../types/common.types";

export default function PageHero({ label, title, text }: ContentHeadingProps) {
  const reducedMotion = useReducedMotion();
  const item = {
    hidden: reducedMotion ? { opacity: 1 } : { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.section
      className="page-hero"
      initial="hidden"
      animate="visible"
      transition={{ staggerChildren: reducedMotion ? 0 : 0.11, delayChildren: 0.08 }}
    >
      <motion.p className="eyebrow" variants={item}>
        {label}
      </motion.p>
      <motion.h1 variants={item}>{title}</motion.h1>
      <motion.p variants={item}>{text}</motion.p>
      <motion.span className="page-number" variants={item}>
        AADHARSHILA / NEPAL
      </motion.span>
    </motion.section>
  );
}
