"use server";

import { z } from "zod";

export interface ContactState {
  ok?: boolean;
  message?: string;
  errors?: Record<string, string>;
  values?: {
    nom?: string;
    email?: string;
    organisation?: string;
    telephone?: string;
    sujet?: string;
    message?: string;
  };
}

const schema = z.object({
  nom: z.string().trim().min(2, "Merci d'indiquer votre nom."),
  email: z.string().trim().email("Adresse e-mail invalide."),
  organisation: z.string().trim().max(120).optional().or(z.literal("")),
  telephone: z.string().trim().max(30).optional().or(z.literal("")),
  sujet: z.string().trim().min(1, "Choisissez un sujet."),
  message: z
    .string()
    .trim()
    .min(10, "Votre message est un peu court (10 caractères minimum).")
    .max(4000, "Message trop long."),
});

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot anti-spam : un bot remplit souvent tous les champs.
  const honeypot = formData.get("website");
  if (typeof honeypot === "string" && honeypot.length > 0) {
    // On fait comme si tout allait bien, sans rien traiter.
    return { ok: true, message: "Merci, votre message a bien été envoyé." };
  }

  const raw = {
    nom: String(formData.get("nom") ?? ""),
    email: String(formData.get("email") ?? ""),
    organisation: String(formData.get("organisation") ?? ""),
    telephone: String(formData.get("telephone") ?? ""),
    sujet: String(formData.get("sujet") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  const parsed = schema.safeParse(raw);

  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!errors[key]) errors[key] = issue.message;
    }
    return { ok: false, errors, values: raw };
  }

  // TODO (côté REPÈRES) : brancher l'envoi réel (e-mail / CRM).
  // Aucune clé/API n'étant configurée, on valide la demande sans l'expédier.
  // Pour activer l'e-mail : ajouter un fournisseur (Resend, SMTP…) ici.
  console.info("[contact] nouvelle demande reçue :", {
    nom: parsed.data.nom,
    email: parsed.data.email,
    sujet: parsed.data.sujet,
  });

  return {
    ok: true,
    message:
      "Merci ! Votre demande a bien été prise en compte. Nous revenons vers vous très vite.",
  };
}
