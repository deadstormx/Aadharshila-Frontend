import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface DashboardStatCardProps {
  label: string;
  value: number;
  detail: string;
  code: string;
  delay?: number;
}

const ICONS: Record<string, ReactNode> = {
  PR: (<><path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" /><path d="M16 9h2a2 2 0 0 1 2 2v10" /><path d="M3 21h18M8 7h4M8 11h4M8 15h4" /></>),
  SV: (<><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" /></>),
  TE: (<><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" /><path d="M9 10h6M9 14h4" /></>),
  BL: (<><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5" /><path d="M9 13h6M9 17h4" /></>),
  IN: (<><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 8 8 6 8-6" /></>),
};

export default function DashboardStatCard({ label, value, detail, code, delay = 0 }: DashboardStatCardProps) {
  return (
    <motion.article
      className="admin-stat-card"
      data-code={code}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
    >
      <div>
        <span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {ICONS[code] ?? ICONS.PR}
          </svg>
        </span>
      </div>
      <strong>{String(value).padStart(2, "0")}</strong>
      <h3>{label}</h3>
      <p>{detail}</p>
    </motion.article>
  );
}