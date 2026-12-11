import { useState } from "react";
import { Code2, Lock, Play, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { projects, type Project } from "@/data/projects";
import { Section } from "./Section";

export function Projects() {
  const [demo, setDemo] = useState<Project | null>(null);
  const [detail, setDetail] = useState<Project | null>(null);
  return (
    <Section id="projets" eyebrow="Projets" title="Ce que j'ai construit" muted>
      <div className="grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article key={p.slug} className={`group flex h-full flex-col rounded-2xl border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-elegant ${p.featured ? "border-primary/40" : "border-border"}`}>
            <div className="mb-5 aspect-video overflow-hidden rounded-xl bg-muted">
              {p.thumbnail && p.demoUrl ? (
                <button type="button" onClick={() => setDemo(p)} className="group/thumbnail relative block size-full" aria-label={`Voir la démo de ${p.title}`}>
                  <img src={p.thumbnail} alt={`Aperçu vidéo de ${p.title}`} className="size-full object-cover transition-transform duration-300 group-hover/thumbnail:scale-105" loading="lazy" />
                  <span className="absolute inset-0 flex items-center justify-center bg-foreground/0 transition-colors group-hover/thumbnail:bg-foreground/10">
                    <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-elegant"><Play className="ml-0.5 size-5 fill-current" /></span>
                  </span>
                </button>
              ) : (
                <div className="flex size-full items-center justify-center px-4 text-center font-heading text-xl font-semibold">{p.title}</div>
              )}
            </div>
            {p.featured && <p className="mb-2 flex items-center gap-1 text-xs font-semibold text-primary uppercase"><Star className="size-3.5" />Projet phare</p>}
            <h3 className="font-heading text-xl font-semibold text-foreground">{p.title}</h3>
            <p className="mt-2 text-muted-foreground">{p.tagline}</p>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {p.stack.map((s) => <li key={s}><Badge variant="secondary">{s}</Badge></li>)}
            </ul>
            <div className="mt-auto flex flex-wrap gap-2 pt-6">
              {p.demoUrl && <Button size="sm" onClick={() => setDemo(p)}><Play className="size-4" />Voir la démo</Button>}
              {p.github ? (
                <Button asChild size="sm" variant="outline"><a href={p.github} target="_blank" rel="noreferrer"><Code2 className="size-4" />Code</a></Button>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-md px-3 text-sm text-muted-foreground"><Lock className="size-4" />Dépôt privé</span>
              )}
              <Button size="sm" variant="ghost" onClick={() => setDetail(p)}>Détails</Button>
            </div>
          </article>
        ))}
      </div>

      <Dialog open={!!demo} onOpenChange={(o) => !o && setDemo(null)}>
        <DialogContent className="max-w-4xl">
          <DialogHeader><DialogTitle>{demo?.title}</DialogTitle><DialogDescription>Démo vidéo du projet</DialogDescription></DialogHeader>
          {demo?.demoUrl && <div className="aspect-video overflow-hidden rounded-lg bg-muted"><iframe src={demo.demoUrl} title={`Démo de ${demo.title}`} className="size-full" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen /></div>}
        </DialogContent>
      </Dialog>

      <Dialog open={!!detail} onOpenChange={(o) => !o && setDetail(null)}>
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
          {detail && (
            <>
              <DialogHeader><DialogTitle className="font-heading text-2xl">{detail.title}</DialogTitle><DialogDescription>{detail.tagline}</DialogDescription></DialogHeader>
              <dl className="space-y-4 text-sm">
                <div><dt className="font-semibold text-foreground">Problème</dt><dd className="text-muted-foreground">{detail.problem}</dd></div>
                <div><dt className="font-semibold text-foreground">Solution</dt><dd className="text-muted-foreground">{detail.solution}</dd></div>
                <div><dt className="font-semibold text-foreground">Fonctionnalités clés</dt><dd><ul className="list-disc pl-5 text-muted-foreground">{detail.features.map((f) => <li key={f}>{f}</li>)}</ul></dd></div>
                <div><dt className="mb-1 font-semibold text-foreground">Stack</dt><dd className="flex flex-wrap gap-1.5">{detail.stack.map((s) => <Badge key={s} variant="secondary">{s}</Badge>)}</dd></div>
                <div><dt className="font-semibold text-foreground">Mon rôle</dt><dd className="text-muted-foreground">{detail.role}</dd></div>
              </dl>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Section>
  );
}
