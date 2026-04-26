"use client";

import type { CSSProperties, ReactNode } from "react";
import { motion } from "framer-motion";
import {
  HiArrowRight,
  HiCheckCircle,
  HiDesktopComputer,
  HiLightningBolt,
  HiShieldCheck,
} from "react-icons/hi";

const levels: {
  name: string;
  scope: string;
  price: string;
  sla: string;
  accent: string;
  featured?: boolean;
  icon: ReactNode;
  features: string[];
}[] = [
  {
    name: "Essentielle",
    scope: "1 serveur / 1 environnement",
    price: "75 000",
    sla: "Jours ouvrés 8h–18h",
    accent: "#0f6971",
    icon: <HiDesktopComputer size={28} />,
    features: [
      "Supervision CPU, RAM, disque",
      "Patching système mensuel",
      "Sauvegardes quotidiennes",
      "Rapport mensuel",
      "Tickets illimités",
    ],
  },
  {
    name: "Business",
    scope: "Jusqu'à 3 serveurs",
    price: "150 000",
    sla: "7j/7 · 8h–20h",
    accent: "#b88925",
    featured: true,
    icon: <HiShieldCheck size={28} />,
    features: [
      "Tout Essentielle +",
      "Maintenance avancée",
      "Escalade prioritaire",
      "Reporting hebdomadaire",
      "Astreinte soir/week-end",
    ],
  },
  {
    name: "Critique",
    scope: "Environnements sensibles",
    price: "300 000",
    sla: "24/7/365",
    accent: "#8f5963",
    icon: <HiLightningBolt size={28} />,
    features: [
      "Tout Business +",
      "PRA & haute disponibilité",
      "Astreinte 24h/24",
      "Sécurité dédiée",
      "Comité de pilotage mensuel",
    ],
  },
];

const slaRows = [
  { label: "Prise en charge critique", value: "< 1h (Critique) · < 4h (Business)" },
  { label: "Intervention majeure", value: "< 4h (Critique) · < 8h (Business)" },
  { label: "Supervision active", value: "Sondes toutes les 5 min" },
];

export default function Infogerance() {
  return (
    <section id="infogerance" className="section">
      <div className="wrap">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <span className="section-kicker">Infogérance</span>
          <h2 className="section-title">3 niveaux selon votre criticité.</h2>
        </motion.div>

        <div className="plans-grid">
          {levels.map((level, index) => {
            const style = { "--accent": level.accent } as CSSProperties;

            return (
              <motion.article
                key={level.name}
                className={`plan-card${level.featured ? " featured" : ""}`}
                style={style}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: index * 0.08 }}
              >
                <div className="plan-icon-badge">
                  {level.icon}
                </div>

                {level.featured ? <span className="plan-badge">Recommandé</span> : null}

                <h3 className="plan-name">{level.name}</h3>
                <p className="plan-scope">{level.scope}</p>

                <div className="plan-price-row">
                  <span className="plan-price">{level.price}</span>
                  <span className="plan-period">FCFA HT / mois</span>
                </div>

                <div className="plan-sla">SLA : {level.sla}</div>

                <ul className="feature-list">
                  {level.features.map((feature) => (
                    <li key={feature} className="feature-item">
                      <HiCheckCircle size={18} color={level.accent} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a href="#contact" className={`btn ${level.featured ? "btn-secondary" : "btn-ghost"} plan-cta`}>
                  Choisir ce plan <HiArrowRight />
                </a>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="sla-grid"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          {slaRows.map((row) => (
            <div key={row.label} className="soft-card sla-row">
              <div className="sla-label">{row.label}</div>
              <div className="sla-value">{row.value}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
