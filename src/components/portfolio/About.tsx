import { about } from "@/data/about";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="a-propos" eyebrow="À propos" title="Qui suis-je ?">
      <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-muted-foreground">
        {about.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
      </div>
    </Section>
  );
}
