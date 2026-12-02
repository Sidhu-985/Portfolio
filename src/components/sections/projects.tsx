import { IconBrandGithub, IconExternalLink, IconStarFilled } from "@tabler/icons-react";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { projects, type Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./section-heading";

function Header({ p }: { p: Project }) {
  return (
    <div
      className={cn(
        "relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br md:h-full md:min-h-32 md:flex-1",
        p.gradient,
      )}
    >
      <div
        aria-hidden
        className="absolute inset-0 [background-size:20px_20px] [background-image:radial-gradient(rgb(255_255_255/0.35)_1px,transparent_1px)]"
      />
      <span className="relative text-5xl drop-shadow-md transition duration-300 group-hover/bento:scale-110 md:text-6xl">
        {p.emoji}
      </span>
      {p.featured && (
        <span className="absolute top-3 left-3 flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
          <IconStarFilled size={12} /> Featured
        </span>
      )}
    </div>
  );
}

function Links({ p }: { p: Project }) {
  const linkCls =
    "inline-flex items-center gap-1 rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium text-neutral-800 transition hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800";
  if (!p.live && !p.code) return null;
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {p.live && (
        <a href={p.live} target="_blank" rel="noopener noreferrer" className={linkCls}>
          <IconExternalLink size={14} /> Live demo
        </a>
      )}
      {p.code && (
        <a href={p.code} target="_blank" rel="noopener noreferrer" className={linkCls}>
          <IconBrandGithub size={14} /> Code
        </a>
      )}
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading
        eyebrow="Projects"
        title="Things I've built"
        description="A few projects I'm proud of: hackathon ideas I kept working on until they were real."
      />
      <BentoGrid className="max-w-none md:auto-rows-[minmax(24rem,auto)]">
        {projects.map((p) => (
          <BentoGridItem
            key={p.title}
            className={cn("p-3", p.featured && "md:col-span-2")}
            header={<Header p={p} />}
            title={<span className="text-lg text-neutral-900 dark:text-white">{p.title}</span>}
            description={
              <>
                <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{p.description}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-md bg-neutral-100 px-2 py-0.5 text-[11px] font-medium text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                <Links p={p} />
              </>
            }
          />
        ))}
      </BentoGrid>
    </section>
  );
}
