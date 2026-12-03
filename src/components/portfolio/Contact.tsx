import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { profile } from "@/data/profile";
import { buildMailto, validateContact, type ContactValues } from "./contact-form";
import { Section } from "./Section";

export function Contact() {
  const [values, setValues] = useState<ContactValues>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<ReturnType<typeof validateContact>>({});
  const set = (k: keyof ContactValues) => (e: { target: { value: string } }) => setValues({ ...values, [k]: e.target.value });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validateContact(values);
    setErrors(errs);
    if (Object.keys(errs).length === 0) window.location.href = buildMailto(profile.email, values);
  };
  const info = [
    { Icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    { Icon: Phone, label: profile.phoneDisplay, href: `tel:${profile.phone}` },
    { Icon: MapPin, label: profile.city },
  ];
  return (
    <Section id="contact" eyebrow="Contact" title="Travaillons ensemble">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="text-lg text-muted-foreground">Une question, une candidature ou un projet ? Écrivez-moi, je réponds rapidement.</p>
          <ul className="mt-6 space-y-4">
            {info.map(({ Icon, label, href }) => (
              <li key={label} className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-primary"><Icon className="size-5" /></span>
                {href ? <a href={href} className="min-w-0 break-all text-foreground hover:text-primary">{label}</a> : <span className="text-foreground">{label}</span>}
              </li>
            ))}
          </ul>
        </div>
        <form noValidate onSubmit={submit} className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
          {([["name", "Nom", "text"], ["email", "Email", "email"]] as const).map(([k, l, t]) => (
            <div key={k} className="space-y-1.5">
              <Label htmlFor={k}>{l}</Label>
              <Input id={k} type={t} value={values[k]} onChange={set(k)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${k}-err` : undefined} />
              {errors[k] && <p id={`${k}-err`} className="text-sm text-destructive">{errors[k]}</p>}
            </div>
          ))}
          <div className="space-y-1.5">
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" rows={5} value={values.message} onChange={set("message")} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} />
            {errors.message && <p id="message-err" className="text-sm text-destructive">{errors.message}</p>}
          </div>
          <Button type="submit" className="w-full sm:w-auto"><Send className="size-4" />Envoyer</Button>
        </form>
      </div>
    </Section>
  );
}
