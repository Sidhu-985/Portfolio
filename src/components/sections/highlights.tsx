import { quote, stats } from "@/data/portfolio";
import { SectionHeading } from "./section-heading";

export function Highlights() {
  return (
    <>
      {/* quote strip */}
      <section
        aria-label="Philosophy"
        className="border-y border-neutral-200 bg-neutral-50/60 px-5 py-14 dark:border-neutral-800/80 dark:bg-neutral-900/30"
      >
        <figure className="mx-auto max-w-3xl text-center">
          <blockquote className="text-xl leading-relaxed font-medium text-balance text-neutral-800 md:text-3xl dark:text-neutral-200">
            <span className="text-emerald-600 dark:text-emerald-400">“</span>
            {quote.text}
            <span className="text-emerald-600 dark:text-emerald-400">”</span>
          </blockquote>
          <figcaption className="mt-5 font-mono text-xs tracking-widest text-neutral-500 uppercase">
            — {quote.by}
          </figcaption>
        </figure>
      </section>

      {/* numbers */}
      <section id="highlights" className="mx-auto max-w-6xl px-5 pt-24">
        <SectionHeading index="01" eyebrow="By the numbers" title="Measured, not just built" />
        <ul className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
          {stats.map((s) => (
            <li
              key={s.label}
              className="flex flex-col rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-500/40 md:p-5 dark:border-neutral-800 dark:bg-neutral-900/60"
            >
              <span className="bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-3xl font-bold text-transparent md:text-4xl dark:from-emerald-300 dark:to-cyan-400">
                {s.value}
              </span>
              <span className="mt-1 text-sm font-semibold text-neutral-900 dark:text-white">{s.label}</span>
              <span className="mt-3 border-t border-neutral-100 pt-3 text-xs leading-relaxed text-neutral-500 dark:border-neutral-800">
                {s.note}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
