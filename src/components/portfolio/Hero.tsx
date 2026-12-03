import { ArrowRight, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "./icons";

export function Hero() {
  const socials = [
    { href: profile.github, label: "GitHub", Icon: GithubIcon },
    { href: profile.linkedin || "#", label: "LinkedIn", Icon: LinkedinIcon },
    { href: profile.email ? `mailto:${profile.email}` : "#contact", label: "Email", Icon: Mail },
    { href: `tel:${profile.phone}`, label: `Téléphone ${profile.phoneDisplay}`, Icon: Phone },
  ];
  return (
    <section id="accueil" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-hero-glow" />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-4 text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="mb-8 rounded-full bg-gradient-primary p-1 shadow-elegant">
          {profile.photo ? (
            <img src={profile.photo} alt="Portrait de Ndéye Ndiaye" className="size-36 rounded-full object-cover sm:size-44" fetchPriority="high" />
          ) : (
            <div role="img" aria-label="Initiales de Ndéye Ndiaye" className="flex size-36 items-center justify-center rounded-full bg-background font-heading text-4xl font-semibold text-primary sm:size-44">NN</div>
          )}
        </div>
        <p className="mb-3 text-sm font-medium tracking-wide text-primary uppercase">Bonjour, je suis</p>
        <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-6xl">{profile.name}</h1>
        <p className="mt-3 font-heading text-xl font-medium text-muted-foreground sm:text-2xl">{profile.title}</p>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">{profile.pitch}</p>
        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button asChild size="lg"><a href="#projets">Voir mes projets <ArrowRight className="size-4" /></a></Button>
          <Button asChild size="lg" variant="outline"><a href="#contact">Me contacter</a></Button>
        </div>
        <ul className="mt-8 flex gap-3">
          {socials.map(({ href, label, Icon }) => (
            <li key={label}>
              <a href={href} aria-label={label} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="flex size-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary">
                <Icon className="size-5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
