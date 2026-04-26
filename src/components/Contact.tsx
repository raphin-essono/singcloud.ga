"use client";

import { type FormEvent, useState } from "react";
import { motion } from "framer-motion";
import {
  HiArrowRight,
  HiCheckCircle,
  HiLocationMarker,
  HiMail,
  HiPhone,
} from "react-icons/hi";

const subjects = [
  "Noms de domaine",
  "Hébergement VPS",
  "Serveur Bare Metal / Dédié",
  "Messagerie professionnelle",
  "Sécurité & Protection",
  "Base de données managée",
  "GPU & IA",
  "Infogérance",
  "Services professionnels",
  "Autre demande",
];

const contacts = [
  {
    icon: <HiPhone size={20} />,
    label: "Téléphone",
    value: "+241 04 137 103",
  },
  {
    icon: <HiMail size={20} />,
    label: "Email",
    value: "contact@sing.ga",
  },
  {
    icon: <HiLocationMarker size={20} />,
    label: "Adresse",
    value: "BP 2280, Rue Pecqueur, Centre-Ville, Libreville, Gabon",
  },
];

type FormState = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

const initialForm: FormState = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const nextErrors: Record<string, string> = {};

    if (!form.name.trim()) nextErrors.name = "Le nom complet est requis.";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) nextErrors.email = "Merci de saisir un email valide.";
    if (!form.subject) nextErrors.subject = "Choisissez un sujet.";
    if (!form.message.trim() || form.message.trim().length < 20) {
      nextErrors.message = "Décrivez un peu mieux le besoin (20 caractères minimum).";
    }

    return nextErrors;
  }

  function updateField<K extends keyof FormState>(field: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) {
        return current;
      }

      const nextErrors = { ...current };
      delete nextErrors[field];
      return nextErrors;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setLoading(true);

    const subject = encodeURIComponent(`[SingCloud] ${form.subject}`);
    const body = encodeURIComponent(
      [
        `Nom: ${form.name}`,
        `Email: ${form.email}`,
        `Téléphone: ${form.phone || "Non renseigné"}`,
        `Sujet: ${form.subject}`,
        "",
        form.message,
      ].join("\n")
    );

    window.location.href = `mailto:contact@sing.ga?subject=${subject}&body=${body}`;

    window.setTimeout(() => {
      setLoading(false);
      setSent(true);
      setForm(initialForm);
      setErrors({});
    }, 700);
  }

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <span className="section-kicker">Prise de contact</span>
          <h2 className="section-title">Parlons de votre besoin et cadrons-le rapidement.</h2>
          <p className="section-copy">Réponse sous 48h ouvrées.</p>
        </motion.div>

        <div className="contact-layout">
          <motion.div
            className="contact-stack"
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.42 }}
          >
            <div className="surface-card contact-card">
              {contacts.map((contact) => (
                <div key={contact.label} className="contact-item">
                  <div className="contact-icon">{contact.icon}</div>
                  <div>
                    <div className="contact-label">{contact.label}</div>
                    <div className="contact-value">{contact.value}</div>
                  </div>
                </div>
              ))}

              <p className="contact-note">
                Réponse standard sous 48h ouvrées avec cadrage initial et proposition adaptée au besoin.
              </p>
            </div>

            <div className="surface-card contact-card">
              <span className="section-kicker">Disponibilité support</span>
              <div className="hours-list">
                {[
                  ["Essentielle", "Lun–Ven · 8h–18h"],
                  ["Business", "7j/7 · 8h–20h"],
                  ["Critique", "24h/24 · 7j/7"],
                ].map(([plan, hours]) => (
                  <div key={plan} className="hours-row">
                    <span className="hours-plan">{plan}</span>
                    <span className="hours-value">{hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="surface-card contact-form-card"
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.42 }}
          >
            {sent ? (
              <div className="success-card">
                <HiCheckCircle size={48} />
                <h3>Demande préparée</h3>
                <p className="section-copy">
                  Votre client mail s&apos;ouvre avec la demande préremplie. Si besoin, vous pouvez revenir et envoyer un
                  autre brief immédiatement.
                </p>
                <button type="button" className="btn btn-ghost" onClick={() => setSent(false)}>
                  Envoyer une autre demande
                </button>
              </div>
            ) : (
              <>
                <div className="contact-form-head">
                  <h3>Décrivez l&apos;essentiel.</h3>
                </div>

                <form onSubmit={handleSubmit} noValidate>
                  <div className="form-grid">
                    <div className="field">
                      <label htmlFor="name">Nom complet *</label>
                      <input
                        id="name"
                        type="text"
                        placeholder="Jean Dupont"
                        value={form.name}
                        onChange={(event) => updateField("name", event.target.value)}
                        className={errors.name ? "input-error" : undefined}
                      />
                      {errors.name ? <span className="field-error">{errors.name}</span> : null}
                    </div>

                    <div className="field">
                      <label htmlFor="email">Email *</label>
                      <input
                        id="email"
                        type="email"
                        placeholder="vous@entreprise.ga"
                        value={form.email}
                        onChange={(event) => updateField("email", event.target.value)}
                        className={errors.email ? "input-error" : undefined}
                      />
                      {errors.email ? <span className="field-error">{errors.email}</span> : null}
                    </div>

                    <div className="field">
                      <label htmlFor="phone">Téléphone</label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="+241 00 000 000"
                        value={form.phone}
                        onChange={(event) => updateField("phone", event.target.value)}
                      />
                    </div>

                    <div className="field">
                      <label htmlFor="subject">Sujet *</label>
                      <select
                        id="subject"
                        value={form.subject}
                        onChange={(event) => updateField("subject", event.target.value)}
                        className={errors.subject ? "input-error" : undefined}
                      >
                        <option value="">Sélectionner un sujet</option>
                        {subjects.map((subject) => (
                          <option key={subject} value={subject}>
                            {subject}
                          </option>
                        ))}
                      </select>
                      {errors.subject ? <span className="field-error">{errors.subject}</span> : null}
                    </div>

                    <div className="field field-wide">
                      <label htmlFor="message">Message *</label>
                      <textarea
                        id="message"
                        placeholder="Votre contexte, la charge visée, les contraintes techniques, vos délais, votre niveau de criticité..."
                        value={form.message}
                        onChange={(event) => updateField("message", event.target.value)}
                        className={errors.message ? "input-error" : undefined}
                      />
                      {errors.message ? <span className="field-error">{errors.message}</span> : null}
                    </div>
                  </div>

                  <div className="hero-actions">
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                      {loading ? "Préparation..." : "Envoyer ma demande"} <HiArrowRight />
                    </button>
                    <span className="pill">Réponse sous 48h ouvrées</span>
                  </div>

                  <p className="form-note">Les champs marqués d&apos;une astérisque sont obligatoires.</p>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
