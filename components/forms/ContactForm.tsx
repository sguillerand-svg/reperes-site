"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";

const SUJETS = [
  "Formation inter-entreprises",
  "Formation intra / sur mesure",
  "Projet Power Platform (cabinet)",
  "Financement / administratif",
  "Autre",
];

const inputCls =
  "w-full rounded-[2px] border border-line bg-paper px-3 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-cobalt";

export default function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);

    // Honeypot anti-spam
    if (String(fd.get("website") ?? "").length > 0) {
      setSent(true);
      return;
    }

    const nom = String(fd.get("nom") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const organisation = String(fd.get("organisation") ?? "").trim();
    const telephone = String(fd.get("telephone") ?? "").trim();
    const sujet = String(fd.get("sujet") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();

    const errs: Record<string, string> = {};
    if (nom.length < 2) errs.nom = "Merci d'indiquer votre nom.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errs.email = "Adresse e-mail invalide.";
    if (!sujet) errs.sujet = "Choisissez un sujet.";
    if (message.length < 10)
      errs.message = "Votre message est un peu court (10 caractères minimum).";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const corps = [
      `Nom : ${nom}`,
      `E-mail : ${email}`,
      organisation ? `Organisation : ${organisation}` : "",
      telephone ? `Téléphone : ${telephone}` : "",
      "",
      message,
    ]
      .filter(Boolean)
      .join("\n");

    const href = `mailto:${SITE.email}?subject=${encodeURIComponent(
      `[Site] ${sujet} — ${nom}`,
    )}&body=${encodeURIComponent(corps)}`;

    window.location.href = href;
    setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-[2px] border border-cobalt/30 bg-cobalt-050 p-8">
        <p className="font-mono text-xs uppercase tracking-wider text-cobalt">
          Message prêt
        </p>
        <p className="mt-3 text-lg text-ink">
          Votre logiciel de messagerie vient de s&apos;ouvrir avec votre message
          pré-rempli — il ne reste qu&apos;à l&apos;envoyer.
        </p>
        <p className="mt-2 text-sm text-ink-soft">
          Rien ne s&apos;est ouvert ? Écrivez-nous directement à{" "}
          <a href={`mailto:${SITE.email}`} className="text-cobalt underline">
            {SITE.email}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* Honeypot (caché aux humains) */}
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>
          Ne pas remplir
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Nom" error={errors.nom} required>
          <input name="nom" className={inputCls} autoComplete="name" />
        </Field>
        <Field label="E-mail" error={errors.email} required>
          <input
            name="email"
            type="email"
            className={inputCls}
            autoComplete="email"
          />
        </Field>
        <Field label="Organisation" error={errors.organisation}>
          <input
            name="organisation"
            className={inputCls}
            autoComplete="organization"
          />
        </Field>
        <Field label="Téléphone" error={errors.telephone}>
          <input
            name="telephone"
            type="tel"
            className={inputCls}
            autoComplete="tel"
          />
        </Field>
      </div>

      <Field label="Sujet" error={errors.sujet} required>
        <select name="sujet" defaultValue="" className={inputCls}>
          <option value="" disabled>
            Choisissez un sujet…
          </option>
          {SUJETS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Message" error={errors.message} required>
        <textarea
          name="message"
          rows={6}
          className={`${inputCls} resize-y`}
          placeholder="Décrivez votre besoin, vos équipes, vos échéances…"
        />
      </Field>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-[2px] bg-cobalt px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-cobalt-600"
        >
          Envoyer la demande <span aria-hidden>→</span>
        </button>
        <p className="text-xs text-ink-faint">Réponse sous 1 à 2 jours ouvrés.</p>
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink">
        {label}
        {required && <span className="text-cobalt"> *</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}
