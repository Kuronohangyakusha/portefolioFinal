import type { ReactNode } from "react";

export function Section({ id, eyebrow, title, children, muted }: { id: string; eyebrow: string; title: string; children: ReactNode; muted?: boolean }) {
  return (
    <section id={id} className={`scroll-mt-16 py-20 sm:py-24 ${muted ? "bg-muted/40" : ""}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-sm font-medium tracking-wide text-primary uppercase">{eyebrow}</p>
        <h2 className="mt-2 mb-10 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}
