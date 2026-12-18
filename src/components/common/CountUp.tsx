import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

export default function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element || !inView) return;
    const show = (n: number) => {
      element.textContent = Math.round(n).toLocaleString();
    };
    if (reduced) return show(value);
    const controls = animate(0, value, { duration: 2.4, ease: "easeOut", onUpdate: show });
    return () => controls.stop();
  }, [inView, value, reduced]);

  return (
    <strong>
      <span ref={ref}>0</span>
      <span className="count-suffix">{suffix}</span>
    </strong>
  );
}