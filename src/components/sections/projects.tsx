import { IconBrandGithub, IconExternalLink, IconStarFilled } from "@tabler/icons-react";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { projects, type Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./section-heading";

function Visual({ p, className }: { p: Project; className?: string }) {
  return (
    <div
      className={cn(
        "relative flex min-h-36 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br",
        p.gradient,
        className,
      )}
    >
      <div
        aria-hidden
        className="absolute inset-0 [background-size:20px_20px] [background-image:radial-gradient(rgb(255_255_255/0.35)_1px,transparent_1px)]"
      />
      <span className="relative text-6xl drop-shadow-md transition duration-300 group-hover:scale-110">{p.emoji}</span>
      {p.featured && (
        <span className="absolute top-3 left-3 flex items-center gap-1 rounded-full bg-black/45 px-2.5 py-1 font-mono text-[10px] tracking-wider text-white uppercase backdrop-blur">
          <IconStarFilled size={11} /> Featured
        </span>
      )}
    </div>
  );
}

function Details({ p }: { p: Project }) {
  const linkCls =
    "inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-3.5 py-1.5 text-xs font-medium text-neutral-800 transition hover:border-emerald-500/50 hover:bg-emerald-500/5 dark:border-neutral-700 dark:text-neutral-200";
  return (
    <div className="flex flex-1 flex-col">
      <p className="font-mono text-[11px] tracking-widest text-neutral-500 uppercase">
        <span className="text-emerald-700 dark:text-emerald-400">{p.category}</span> · {p.year}
      </p>
      <p className="mt-3 w-fit rounded-md bg-neutral-100 px-2 py-0.5 text-xs text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300">
        {p.role}
      </p>
      <h3
        className={cn(
          "mt-3 font-bold tracking-tight text-neutral-900 dark:text-white",
          p.featured ? "text-2xl md:text-3xl" : "text-xl",
        )}
      >
        {p.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{p.description}</p>

      {p.metrics.length > 0 && (
        <dl className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-neutral-200 p-3 sm:grid-cols-3 dark:border-neutral-800">
          {p.metrics.map((m) => (
            <div key={m.label}>
              <dt className="sr-only">{m.label}</dt>
              <dd className="text-lg font-bold text-neutral-900 dark:text-white">{m.value}</dd>
              <dd className="font-mono text-[10px] tracking-wider text-neutral-500 uppercase">{m.label}</dd>
            </div>
          ))}
        </dl>
      )}

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {p.tags.map((t) => (
          <li
            key={t}
            className="rounded-md border border-neutral-200 px-2 py-0.5 font-mono text-[10px] text-neutral-600 dark:border-neutral-800 dark:text-neutral-400"
          >
            {t}
          </li>
        ))}
      </ul>

      {(p.live || p.code) && (
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          {p.live && (
            <a href={p.live} target="_blank" rel="noopener noreferrer" className={linkCls}>
              <IconExternalLink size={14} /> Live demo
            </a>
          )}
          {p.code && (
            <a href={p.code} target="_blank" rel="noopener noreferrer" className={linkCls}>
              <IconBrandGithub size={14} /> Source
            </a>
          )}
        </div>
      )}
    </div>
  );
}

function Card({ p }: { p: Project }) {
  return (
    <li className={cn("group relative list-none rounded-2xl", p.featured && "md:col-span-2")}>
      <GlowingEffect spread={40} glow disabled={false} proximity={64} inactiveZone={0.01} borderWidth={2} />
      <div
        className={cn(
          "relative flex h-full flex-col gap-5 rounded-2xl border border-neutral-200 bg-white p-4 md:p-5 dark:border-neutral-800 dark:bg-neutral-950",
          p.featured && "md:flex-row md:gap-8",
        )}
      >
        <Visual p={p} className={p.featured ? "md:w-[45%] md:shrink-0" : undefined} />
        <Details p={p} />
      </div>
    </li>
  );
}

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading
        index="03"
        eyebrow="Selected work"
        title="Things I've built"
        description="Hackathon ideas I kept working on until they were real, with the numbers to show for it."
      />
      <ul className="grid gap-4 md:grid-cols-2">
        {projects.map((p) => (
          <Card key={p.title} p={p} />
        ))}
      </ul>
    </section>
  );
}
