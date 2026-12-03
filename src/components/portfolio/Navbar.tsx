import { useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";

const links = [
  { href: "#accueil", label: "Accueil" },
  { href: "#projets", label: "Projets" },
  { href: "#parcours", label: "Parcours" },
  { href: "#competences", label: "Compétences" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <nav aria-label="Navigation principale" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#accueil" className="font-heading text-lg font-semibold text-foreground">
          Ndéye<span className="text-primary">.</span>
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring">{l.label}</a>
            </li>
          ))}
        </ul>
        <div className="hidden md:block">
          <Button asChild size="sm"><a href={profile.cv} download><Download className="size-4" />Télécharger mon CV</a></Button>
        </div>
        <button type="button" className="rounded-md p-2 text-foreground md:hidden" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-border bg-background px-4 pb-4 md:hidden">
          <ul className="flex flex-col py-2">
            {links.map((l) => (
              <li key={l.href}><a href={l.href} onClick={() => setOpen(false)} className="block rounded-md px-3 py-3 text-foreground hover:bg-accent">{l.label}</a></li>
            ))}
          </ul>
          <Button asChild className="w-full"><a href={profile.cv} download><Download className="size-4" />Télécharger mon CV</a></Button>
        </div>
      )}
    </header>
  );
}
