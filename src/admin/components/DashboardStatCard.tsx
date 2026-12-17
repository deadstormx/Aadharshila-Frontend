import { motion } from "framer-motion";

interface DashboardStatCardProps {
  label: string;
  value: number;
  detail: string;
  code: string;
  delay?: number;
}

export default function DashboardStatCard({
  label,
  value,
  detail,
  code,
  delay = 0,
}: DashboardStatCardProps) {
  return (
    <motion.article
      className="admin-stat-card"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.35 }}
    >
      <div>
        <span>{code}</span>
        <small>DEMO DATA</small>
      </div>
      <strong>{String(value).padStart(2, "0")}</strong>
      <h3>{label}</h3>
      <p>{detail}</p>
    </motion.article>
  );
}
