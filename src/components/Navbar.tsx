"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const links = [
  { label: "Offres", href: "#offres" },
  { label: "Infogérance", href: "#infogerance" },
  { label: "Processus", href: "#processus" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 900) {
        setOpen(false);
      }
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="wrap">
        <div className="nav-shell">
          <a href="#" className="brand" aria-label="Retour en haut de page">
            <div className="brand-mark">
              <Image src="/logo.png" alt="SING" width={40} height={40} priority />
              <div className="brand-copy">
                <span className="brand-name">
                  <strong>SING</strong> Cloud
                </span>
                <span className="brand-subtitle">Infrastructure cloud souveraine pour les entreprises</span>
              </div>
            </div>
          </a>

          <nav className="nav-links" aria-label="Navigation principale">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
            <a href="#contact" className="btn btn-secondary">
              Demander un devis
            </a>
          </nav>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              {open ? (
                <>
                  <path d="M4 4L16 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M16 4L4 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <path d="M3 5H17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M3 10H17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M3 15H17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </>
              )}
            </svg>
          </button>
        </div>

        {open ? (
          <div id="mobile-nav" className="mobile-nav">
            <nav className="mobile-nav-list" aria-label="Navigation mobile">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="mobile-nav-link"
                  onClick={() => setOpen(false)}
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
              <a href="#contact" className="btn btn-secondary" onClick={() => setOpen(false)}>
                Demander un devis
              </a>
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  );
}
