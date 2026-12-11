import { skills } from "@/data/about";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section id="competences" eyebrow="Compétences" title="Mes outils" muted>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g) => (
          <div key={g.group} className="rounded-2xl border border-border bg-card p-6">
            <h3 className="font-heading text-lg font-semibold text-foreground">{g.group}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.items.map((s) => <li key={s} className="rounded-full bg-accent px-3 py-1 text-sm font-medium text-accent-foreground">{s}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
