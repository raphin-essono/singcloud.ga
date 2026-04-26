import Image from "next/image";
import { HiArrowRight } from "react-icons/hi";

const footerColumns = [
  {
    title: "Offres",
    links: [
      { label: "VPS & serveurs", href: "#offres" },
      { label: "Messagerie", href: "#offres" },
      { label: "Sécurité", href: "#offres" },
      { label: "GPU & IA", href: "#offres" },
    ],
  },
  {
    title: "Exploitation",
    links: [
      { label: "Infogérance", href: "#infogerance" },
      { label: "Processus client", href: "#processus" },
      { label: "Prise de contact", href: "#contact" },
    ],
  },
  {
    title: "Ressources",
    links: [
      { label: "Catalogue 2026", href: "/Catalogue_SING_CLOUD_2026.pdf" },
      { label: "Mentions légales", href: "#" },
      { label: "Politique de confidentialité", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-shell">
        <div className="footer-grid">
          <div>
            <a href="#" className="brand" aria-label="Retour en haut de page">
              <div className="brand-mark">
                <Image src="/logo.png" alt="SING" width={42} height={42} />
                <div className="brand-copy">
                  <span className="brand-name">
                    <strong>SING</strong> Cloud
                  </span>
                  <span className="brand-subtitle">Infrastructure souveraine, support local, exploitation claire</span>
                </div>
              </div>
            </a>

            <p className="footer-brand-copy">
              Filiale cloud de SING, pensée pour les entreprises qui veulent une présence numérique sérieuse, opérable
              et documentée, avec une lecture plus premium que la version précédente.
            </p>

            <div className="hero-actions">
              <a href="#contact" className="btn btn-light">
                Demander un devis <HiArrowRight />
              </a>
            </div>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <div className="footer-title">{column.title}</div>
              <ul className="footer-links">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a className="footer-link" href={link.href}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <div>
            © {new Date().getFullYear()} SING SA · RCCM : RG LBV 2018B22204 · NIF 046820X
            <br />
            BP 2280, Rue Pecqueur Centre-Ville, Libreville, Gabon
          </div>

          <div className="footer-meta-links">
            <a className="footer-link" href="#">
              CGV
            </a>
            <a className="footer-link" href="#">
              Cookies
            </a>
            <a className="footer-link" href="#contact">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
