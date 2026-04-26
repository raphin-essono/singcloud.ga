"use client";

import type { CSSProperties, ReactNode } from "react";
import { motion } from "framer-motion";
import {
  HiChip,
  HiCode,
  HiDatabase,
  HiGlobe,
  HiMail,
  HiServer,
  HiShieldCheck,
} from "react-icons/hi";

type Offer = {
  name: string;
  highlight: string;
  price: string;
};

type Category = {
  id: string;
  icon: ReactNode;
  title: string;
  tagline: string;
  color: string;
  offers: Offer[];
};

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, delay: index * 0.06 },
  }),
};

const categories: Category[] = [
  {
    id: "domaines",
    icon: <HiGlobe size={36} />,
    title: "Noms de domaine",
    tagline: "30+ extensions · .ga .com .africa .io",
    color: "#b88925",
    offers: [
      { name: ".ga", highlight: "Extension gabonaise", price: "Sur devis" },
      { name: ".com / .net / .org", highlight: "Génériques internationales", price: "dès 8 000 FCFA/an" },
      { name: ".africa / .app / .io", highlight: "Extensions modernes", price: "dès 15 000 FCFA/an" },
      { name: ".fr / .eu / .be", highlight: "Extensions européennes", price: "dès 10 000 FCFA/an" },
    ],
  },
  {
    id: "hebergement",
    icon: <HiServer size={36} />,
    title: "Hébergement & Serveurs",
    tagline: "VPS · Bare Metal · Serveurs dédiés",
    color: "#0f6971",
    offers: [
      { name: "VPS Starter", highlight: "1 vCPU · 2 Go · 20 Go SSD", price: "dès 12 000 FCFA/mois" },
      { name: "VPS Pro", highlight: "8 vCPU · 32 Go · 200 Go NVMe", price: "dès 72 000 FCFA/mois" },
      { name: "Bare Metal", highlight: "4 cœurs · 16 Go · 500 Go", price: "dès 120 000 FCFA/mois" },
      { name: "Dédié Enterprise", highlight: "32 cœurs · 256 Go · 4 To", price: "dès 780 000 FCFA/mois" },
    ],
  },
  {
    id: "messagerie",
    icon: <HiMail size={36} />,
    title: "Messagerie professionnelle",
    tagline: "Zimbra · Microsoft 365 · Exchange",
    color: "#8f5963",
    offers: [
      { name: "Zimbra Starter", highlight: "5 boîtes · 10 Go", price: "35 000 FCFA/mois" },
      { name: "Zimbra Business", highlight: "25 boîtes · 50 Go", price: "95 000 FCFA/mois" },
      { name: "Microsoft 365", highlight: "Exchange · Teams · OneDrive", price: "18 000 FCFA/boîte/mois" },
      { name: "Boîte supp.", highlight: "Ajout sur tenant existant", price: "5 000 FCFA/boîte/mois" },
    ],
  },
  {
    id: "securite",
    icon: <HiShieldCheck size={36} />,
    title: "Sécurité",
    tagline: "Anti-DDoS · SSL · VPN · WAF · Audit",
    color: "#b88925",
    offers: [
      { name: "Anti-DDoS", highlight: "Filtrage inclus ou avancé", price: "inclus / sur devis" },
      { name: "SSL Wildcard", highlight: "Cert. + déploiement", price: "35 000 FCFA/an" },
      { name: "VPN d'accès", highlight: "WireGuard · MFA", price: "dès 30 000 FCFA/mois" },
      { name: "WAF + Audit", highlight: "OWASP Top 10 · Pentest", price: "dès 45 000 FCFA/mois" },
    ],
  },
  {
    id: "databases",
    icon: <HiDatabase size={36} />,
    title: "Bases de données managées",
    tagline: "PostgreSQL · MySQL · MongoDB · Redis",
    color: "#0f6971",
    offers: [
      { name: "PostgreSQL", highlight: "1 nœud · 2 Go · 80 Go SSD", price: "20 000 FCFA/mois" },
      { name: "MySQL HA", highlight: "2 nœuds · haute dispo", price: "85 000 FCFA/mois" },
      { name: "MongoDB", highlight: "Replica set · 4 Go", price: "40 000 FCFA/mois" },
      { name: "Redis Cache", highlight: "Sessions & cache mémoire", price: "15 000 FCFA/mois" },
    ],
  },
  {
    id: "gpu",
    icon: <HiChip size={36} />,
    title: "GPU & IA",
    tagline: "L4 · H100 · Clusters multi-nœuds",
    color: "#8f5963",
    offers: [
      { name: "GPU L4", highlight: "24 Go VRAM · inférence", price: "dès 350 000 FCFA/mois" },
      { name: "GPU H100", highlight: "80 Go VRAM · entraînement", price: "sur devis" },
      { name: "Cluster GPU", highlight: "Multi-nœuds · stockage partagé", price: "sur devis" },
    ],
  },
  {
    id: "services",
    icon: <HiCode size={36} />,
    title: "Services professionnels",
    tagline: "Migration · Développement · Conseil",
    color: "#b88925",
    offers: [
      { name: "Onboarding", highlight: "Mise en service complète", price: "50 000 FCFA" },
      { name: "Migration", highlight: "DNS · SSL · recette", price: "100 000 FCFA" },
      { name: "Site vitrine", highlight: "5 pages · responsive · SEO", price: "350 000 FCFA" },
      { name: "Dev sur mesure", highlight: "Specs · dev · déploiement", price: "65 000 FCFA/jour" },
    ],
  },
];

function CategoryBlock({ category, index }: { category: Category; index: number }) {
  const accentStyle = { "--accent": category.color } as CSSProperties;

  return (
    <motion.article
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={fadeUp}
      className="surface-card offer-category"
      style={accentStyle}
    >
      <div className="offer-category-head">
        <div className="offer-category-icon-lg">{category.icon}</div>
        <div className="offer-category-meta">
          <h3 className="offer-category-title">{category.title}</h3>
          <p className="offer-category-tagline">{category.tagline}</p>
        </div>
      </div>

      <div className="offer-list-v2">
        {category.offers.map((offer) => (
          <div key={offer.name} className="offer-card-v2">
            <div className="offer-card-v2-left">
              <div className="offer-card-v2-name">{offer.name}</div>
              <div className="offer-card-v2-highlight">{offer.highlight}</div>
            </div>
            <div className="offer-card-v2-price">{offer.price}</div>
          </div>
        ))}
      </div>
    </motion.article>
  );
}

export default function Offres() {
  return (
    <section id="offres" className="section section-alt">
      <div className="wrap">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <span className="section-kicker">Catalogue 2026</span>
          <h2 className="section-title">Nos offres cloud en un coup d&apos;œil.</h2>
          <p className="section-copy">7 familles de services · tarifs en FCFA · support local.</p>
        </motion.div>

        <div className="offers-grid-v2">
          {categories.map((category, index) => (
            <CategoryBlock key={category.id} category={category} index={index} />
          ))}
        </div>

        <motion.div
          className="surface-card cta-band"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <div>
            <h3 className="cta-title">Besoin d&apos;un chiffrage sur mesure&nbsp;?</h3>
            <p className="cta-copy">
              Nous adaptons l&apos;infrastructure à votre charge, criticité et budget.
            </p>
          </div>
          <a href="#contact" className="btn btn-primary">
            Demander une configuration dédiée
          </a>
        </motion.div>
      </div>
    </section>
  );
}
