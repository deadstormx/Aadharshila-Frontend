import { motion, useReducedMotion } from "framer-motion";
import type { TeamMember } from "../../admin/types/admin.types";

export default function TeamSection({ team }: { team: TeamMember[] }) {
  const reduced = useReducedMotion();

  if (team.length === 0) return null;

  return (
    <section className="staff section">
      <div className="section-heading">
        <p className="eyebrow">THE PEOPLE / 02</p>
        <h2>A coordinated team, around one table.</h2>
      </div>

      <div className="staff-grid">
        {team.map((member, index) => {
          const link = member.portfolioUrl?.trim() ?? "";
          const hasLink = /^https?:\/\//i.test(link);

          return (
            <motion.article
              key={member.id}
              className="staff-card"
              tabIndex={0}
              initial={reduced ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: (index % 4) * 0.12, ease: "easeOut" }}
            >
              <div className="staff-photo">
                {member.image ? (
                  <img src={member.image} alt={member.name} loading="lazy" decoding="async" />
                ) : (
                  <span>{member.name.charAt(0)}</span>
                )}

                {member.biography && <p className="staff-bio">{member.biography}</p>}

                {hasLink && (
                  <a
                    className="staff-link"
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${member.name}'s portfolio`}
                  >
                    <span>View portfolio ↗</span>
                  </a>
                )}
              </div>

              <h3>{member.name}</h3>
              <p className="staff-role">{member.designation}</p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}