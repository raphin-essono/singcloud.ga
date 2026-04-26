"use client";

import { motion } from "framer-motion";
import {
  HiCurrencyDollar,
  HiOfficeBuilding,
  HiShieldCheck,
} from "react-icons/hi";

const cards = [
  {
    icon: <HiOfficeBuilding size={32} />,
    title: "Local",
    copy: "Équipe à Libreville, interlocuteur proche.",
    stat: "Libreville",
    statLabel: "Pilotage local",
    accent: "#0f6971",
  },
  {
    icon: <HiCurrencyDollar size={32} />,
    title: "Lisible",
    copy: "Tarifs en FCFA, périmètre clair.",
    stat: "FCFA",
    statLabel: "Facturation directe",
    accent: "#b88925",
  },
  {
    icon: <HiShieldCheck size={32} />,
    title: "Opéré",
    copy: "Supervision, sécurité, SLA et reporting.",
    stat: "99.9%",
    statLabel: "Uptime garanti",
    accent: "#8f5963",
  },
];

export default function Positioning() {
  return (
    <section className="section">
      <div className="wrap">
        <motion.div
          className="positioning-copy"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <span className="section-kicker">Pourquoi SingCloud</span>
          <h2 className="section-title">Un cloud qui parle votre langue.</h2>
        </motion.div>

        <div className="positioning-card-grid">
          {cards.map((card, index) => (
            <motion.article
              key={card.title}
              className="surface-card positioning-card-v2"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.38, delay: index * 0.08 }}
            >
              <div className="positioning-card-icon-v2" style={{ background: `${card.accent}15`, borderColor: `${card.accent}30`, color: card.accent }}>
                {card.icon}
              </div>
              <h3 className="positioning-card-title-v2">{card.title}</h3>
              <p className="positioning-card-copy">{card.copy}</p>
              <div className="positioning-card-stat">
                <span className="positioning-stat-value" style={{ color: card.accent }}>{card.stat}</span>
                <span className="positioning-stat-label">{card.statLabel}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
