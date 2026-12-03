import { timeline } from "@/data/about";
import { Section } from "./Section";

export function Timeline() {
  return (
    <Section id="parcours" eyebrow="Parcours" title="Mon parcours">
      <ol className="relative max-w-3xl border-l-2 border-primary/30 pl-8">
        {timeline.map((t) => (
          <li key={t.title} className="relative pb-10 last:pb-0">
            <span aria-hidden className="absolute top-1.5 -left-[41px] size-4 rounded-full border-4 border-background bg-primary" />
            <p className="text-sm font-medium text-primary">{t.period}</p>
            <h3 className="mt-1 font-heading text-lg font-semibold text-foreground">{t.title}</h3>
            <p className="text-sm text-muted-foreground">{t.place}</p>
            <p className="mt-2 text-muted-foreground">{t.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
