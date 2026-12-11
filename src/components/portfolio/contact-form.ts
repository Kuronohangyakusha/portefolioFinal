export type ContactValues = { name: string; email: string; message: string };

export function validateContact(v: ContactValues) {
  const errors: Partial<Record<keyof ContactValues, string>> = {};
  if (v.name.trim().length < 2) errors.name = "Indiquez votre nom.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) errors.email = "Adresse email invalide.";
  if (v.message.trim().length < 10) errors.message = "Le message doit faire au moins 10 caractères.";
  return errors;
}

export function buildMailto(to: string, v: ContactValues) {
  const subject = `Contact portfolio — ${v.name.trim()}`;
  const body = `${v.message.trim()}\n\n${v.name.trim()} (${v.email.trim()})`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
