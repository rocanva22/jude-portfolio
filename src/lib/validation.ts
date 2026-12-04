export const PROJECT_TYPES = [
  "Graphic Design",
  "Branding & Identity",
  "Web Design",
  "Web Development",
  "UI/UX Design",
  "Autre",
] as const;

export type ContactValues = {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(input: Partial<Record<keyof ContactValues, unknown>>): {
  ok: boolean;
  errors: ContactErrors;
  values: ContactValues;
} {
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

  const values: ContactValues = {
    name: str(input.name),
    email: str(input.email),
    projectType: str(input.projectType),
    budget: str(input.budget),
    message: str(input.message),
  };

  const errors: ContactErrors = {};

  if (values.name.length < 2) errors.name = "Indiquez votre nom complet (2 caractères minimum).";
  else if (values.name.length > 100) errors.name = "Le nom est trop long (100 caractères maximum).";

  if (!values.email) errors.email = "Indiquez votre adresse e-mail.";
  else if (!EMAIL_RE.test(values.email) || values.email.length > 160)
    errors.email = "Cette adresse e-mail n'est pas valide. Exemple : nom@domaine.com";

  if (!(PROJECT_TYPES as readonly string[]).includes(values.projectType))
    errors.projectType = "Choisissez un type de projet dans la liste.";

  if (values.budget.length > 80) errors.budget = "Le budget indicatif est trop long (80 caractères maximum).";

  if (values.message.length < 20)
    errors.message = "Décrivez votre projet en quelques phrases (20 caractères minimum).";
  else if (values.message.length > 2000)
    errors.message = "Le message est trop long (2000 caractères maximum).";

  return { ok: Object.keys(errors).length === 0, errors, values };
}
