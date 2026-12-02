"use client";

import { useActionState } from "react";
import { submitContact, type ContactState } from "@/app/contact/actions";

const initial: ContactState = {};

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
  const [state, formAction, pending] = useActionState(submitContact, initial);

  if (state.ok) {
    return (
      <div className="rounded-[2px] border border-cobalt/30 bg-cobalt-050 p-8">
        <p className="font-mono text-xs uppercase tracking-wider text-cobalt">
          Message envoyé
        </p>
        <p className="mt-3 text-lg text-ink">{state.message}</p>
      </div>
    );
  }

  const err = state.errors ?? {};
  const val = state.values ?? {};

  return (
    <form action={formAction} className="space-y-5" noValidate>
      {/* Honeypot (caché aux humains) */}
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>
          Ne pas remplir
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Nom" error={err.nom} required>
          <input
            name="nom"
            defaultValue={val.nom}
            className={inputCls}
            autoComplete="name"
          />
        </Field>
        <Field label="E-mail" error={err.email} required>
          <input
            name="email"
            type="email"
            defaultValue={val.email}
            className={inputCls}
            autoComplete="email"
          />
        </Field>
        <Field label="Organisation" error={err.organisation}>
          <input
            name="organisation"
            defaultValue={val.organisation}
            className={inputCls}
            autoComplete="organization"
          />
        </Field>
        <Field label="Téléphone" error={err.telephone}>
          <input
            name="telephone"
            type="tel"
            defaultValue={val.telephone}
            className={inputCls}
            autoComplete="tel"
          />
        </Field>
      </div>

      <Field label="Sujet" error={err.sujet} required>
        <select name="sujet" defaultValue={val.sujet ?? ""} className={inputCls}>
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

      <Field label="Message" error={err.message} required>
        <textarea
          name="message"
          rows={6}
          defaultValue={val.message}
          className={`${inputCls} resize-y`}
          placeholder="Décrivez votre besoin, vos équipes, vos échéances…"
        />
      </Field>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center gap-2 rounded-[2px] bg-cobalt px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-cobalt-600 disabled:opacity-60"
        >
          {pending ? "Envoi…" : "Envoyer la demande"}
          {!pending && <span aria-hidden>→</span>}
        </button>
        <p className="text-xs text-ink-faint">
          Réponse sous 1 à 2 jours ouvrés.
        </p>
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
