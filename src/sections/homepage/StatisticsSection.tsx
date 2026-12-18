import { motion, useReducedMotion } from "framer-motion";
import CountUp from "../../components/common/CountUp";
import { useCompanySettingsData } from "../../hooks/useCmsData";

export default function StatisticsSection() {
  const [settings] = useCompanySettingsData();
  const reduced = useReducedMotion();
  const items = (settings.achievements ?? []).filter((item) => item.label.trim() && item.value > 0);

  if (items.length === 0) return null;

  return (
    <section className="achievements">
      <div className="achievements-inner">
        <p className="eyebrow">OUR JOURNEY SO FAR</p>
        <h2>
          Numbers built on <em>trust.</em>
        </h2>

        <div className="achievements-grid">
          {items.map((item, index) => (
            <motion.div
              className="achievement"
              key={item.id}
              initial={reduced ? false : { opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: index * 0.12, ease: "easeOut" }}
            >
          
              <CountUp value={item.value} suffix={item.suffix} />
              <span className="achievement-label">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}