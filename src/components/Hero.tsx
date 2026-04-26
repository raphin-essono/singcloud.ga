"use client";

import { motion } from "framer-motion";
import {
  HiArrowRight,
  HiDownload,
} from "react-icons/hi";

const stats = [
  { value: "99.9%", label: "Uptime garanti" },
  { value: "24/7", label: "Support critique" },
  { value: "48h", label: "Mise en service" },
  { value: "FCFA", label: "Facturation locale" },
];

/* Animated SVG cloud visual — inline so no external asset needed */
function CloudVisual() {
  return (
    <div className="hero-visual">
      <motion.svg
        viewBox="0 0 480 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="hero-svg"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Background glow circles — continuous pulse */}
        <motion.circle
          cx="240" cy="200" r="160" fill="url(#glow1)"
          animate={{ opacity: [0.14, 0.24, 0.14], r: [155, 165, 155] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.circle
          cx="320" cy="140" r="100" fill="url(#glow2)"
          animate={{ opacity: [0.1, 0.2, 0.1], r: [95, 105, 95] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />

        {/* Cloud shape — gentle breathing */}
        <motion.path
          d="M140 260c-33 0-60-27-60-60 0-28 19-51 45-57 2-42 36-75 78-75 30 0 56 17 69 42 8-5 18-8 28-8 30 0 55 25 55 55 0 3 0 6-1 9 20 8 33 27 33 50 0 30-24 54-54 54H140z"
          fill="rgba(255,255,255,0.85)"
          stroke="rgba(15,105,113,0.3)"
          strokeWidth="1.5"
          animate={{ opacity: [0.8, 1, 0.8], scale: [0.995, 1.005, 0.995] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "240px 210px" }}
        />

        {/* Server rack icon */}
        <rect x="195" y="175" width="90" height="65" rx="8" fill="#0f6971" opacity="0.12" stroke="#0f6971" strokeWidth="1" />
        <rect x="210" y="185" width="60" height="10" rx="3" fill="#0f6971" opacity="0.8" />
        <rect x="210" y="200" width="60" height="10" rx="3" fill="#b88925" opacity="0.8" />
        <rect x="210" y="215" width="60" height="10" rx="3" fill="#8f5963" opacity="0.8" />

        {/* Blink indicator dots — continuous blink */}
        <motion.circle cx="272" cy="190" r="2.5" fill="#2dd4bf"
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.circle cx="272" cy="205" r="2.5" fill="#fbbf24"
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
        />
        <motion.circle cx="272" cy="220" r="2.5" fill="#f472b6"
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
        />

        {/* Network nodes — continuous pulse */}
        {[
          { cx: 120, cy: 300, pulseDelay: 0 },
          { cx: 200, cy: 320, pulseDelay: 0.8 },
          { cx: 280, cy: 330, pulseDelay: 1.6 },
          { cx: 360, cy: 310, pulseDelay: 2.4 },
          { cx: 400, cy: 280, pulseDelay: 0.4 },
        ].map((node, i) => (
          <g key={i}>
            <line
              x1="240" y1="230" x2={node.cx} y2={node.cy}
              stroke="rgba(15,105,113,0.2)" strokeWidth="1" strokeDasharray="4 3"
            />
            {/* Outer ring — pulse */}
            <motion.circle
              cx={node.cx} cy={node.cy} r="8"
              fill="rgba(15,105,113,0.1)" stroke="#0f6971" strokeWidth="1"
              animate={{ r: [7, 10, 7], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: node.pulseDelay }}
            />
            {/* Inner dot — pulse */}
            <motion.circle
              cx={node.cx} cy={node.cy} r="3"
              fill="#0f6971"
              animate={{ r: [2.5, 3.5, 2.5], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: node.pulseDelay }}
            />
          </g>
        ))}

        {/* Shield icon (security) — subtle float */}
        <motion.g
          animate={{ y: [0, -4, 0], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >
          <path d="M380 150l-15 8v14c0 10 6 19 15 22 9-3 15-12 15-22v-14l-15-8z" fill="rgba(184,137,37,0.15)" stroke="#b88925" strokeWidth="1" />
          <path d="M375 167l5 5 10-10" stroke="#b88925" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </motion.g>

        {/* Database icon — subtle float */}
        <motion.g
          animate={{ y: [0, -3, 0], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          <ellipse cx="100" cy="155" rx="20" ry="8" fill="rgba(143,89,99,0.12)" stroke="#8f5963" strokeWidth="1" />
          <path d="M80 155v22c0 4.4 9 8 20 8s20-3.6 20-8v-22" stroke="#8f5963" fill="none" strokeWidth="1" />
          <ellipse cx="100" cy="166" rx="20" ry="8" fill="none" stroke="#8f5963" strokeWidth="0.5" opacity="0.4" />
        </motion.g>

        <defs>
          <radialGradient id="glow1"><stop stopColor="#0f6971" /><stop offset="1" stopColor="transparent" /></radialGradient>
          <radialGradient id="glow2"><stop stopColor="#b88925" /><stop offset="1" stopColor="transparent" /></radialGradient>
        </defs>
      </motion.svg>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <motion.div
            className="surface-card hero-copy-card"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <div className="hero-content">
              <span className="section-kicker">Cloud souverain · Gabon</span>

              <h1 className="hero-title">
                Cloud local. <strong>Exploitation sérieuse.</strong>
              </h1>

              <p className="hero-lead">
                Hébergement, sécurité et services managés pour les entreprises africaines.
              </p>

              <div className="hero-actions">
                <a href="#contact" className="btn btn-primary">
                  Parler à un expert <HiArrowRight />
                </a>
                <a href="/Catalogue_SING_CLOUD_2026.pdf" download className="btn btn-ghost">
                  <HiDownload /> Catalogue 2026
                </a>
              </div>

              <div className="hero-stats">
                {stats.map((stat) => (
                  <div key={stat.label} className="hero-stat">
                    <div className="hero-stat-value">{stat.value}</div>
                    <div className="hero-stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.aside
            className="hero-visual-panel"
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <CloudVisual />
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
