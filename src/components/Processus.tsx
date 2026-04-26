"use client";

import type { CSSProperties, ReactNode } from "react";
import { motion } from "framer-motion";
import {
  HiChat,
  HiCog,
  HiDocumentText,
  HiLightningBolt,
  HiSearch,
  HiSwitchHorizontal,
} from "react-icons/hi";

const steps: { num: string; title: string; icon: ReactNode; desc: string }[] = [
  {
    num: "01",
    title: "Qualification",
    icon: <HiSearch size={22} />,
    desc: "Besoin, contraintes, budget.",
  },
  {
    num: "02",
    title: "Chiffrage & SLA",
    icon: <HiDocumentText size={22} />,
    desc: "Architecture, devis, périmètre.",
  },
  {
    num: "03",
    title: "Provisioning",
    icon: <HiCog size={22} />,
    desc: "Infra, accès, sécurité.",
  },
  {
    num: "04",
    title: "Migration",
    icon: <HiSwitchHorizontal size={22} />,
    desc: "Données, mail, applicatifs.",
  },
  {
    num: "05",
    title: "Recette",
    icon: <HiLightningBolt size={22} />,
    desc: "Tests et validation.",
  },
  {
    num: "06",
    title: "Exploitation",
    icon: <HiChat size={22} />,
    desc: "Support, supervision, reporting.",
  },
];

const accents = ["#0f6971", "#b88925", "#8f5963"];

export default function Processus() {
  return (
    <section id="processus" className="section section-alt">
      <div className="wrap">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <span className="section-kicker">Mise en service</span>
          <h2 className="section-title">6 étapes, de la demande à l&apos;exploitation.</h2>
          <p className="section-copy">
            Un processus clair et lisible pour chaque projet.
          </p>
        </motion.div>

        <div className="process-grid">
          {steps.map((step, index) => {
            const style = { "--accent": accents[index % accents.length] } as CSSProperties;

            return (
              <motion.article
                key={step.num}
                className="process-step"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.36, delay: index * 0.06 }}
                style={style}
              >
                <div className="process-step-icon">{step.icon}</div>
                <div className="process-step-num">{step.num}</div>
                <h3 className="process-step-title">{step.title}</h3>
                <p className="process-step-desc">{step.desc}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
