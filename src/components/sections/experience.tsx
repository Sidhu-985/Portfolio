"use client";
import { Timeline } from "@/components/ui/timeline";
import { experience } from "@/data/portfolio";
import { SectionHeading } from "./section-heading";

export function Experience() {
  const data = experience.map((e) => ({
    title: e.period,
    content: (
      <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">{e.title}</h3>
        <p className="mb-3 text-sm text-emerald-700 dark:text-emerald-400">{e.org}</p>
        <ul className="list-disc space-y-1.5 pl-5 text-sm text-neutral-600 dark:text-neutral-400">
          {e.points.map((pt) => (
            <li key={pt}>{pt}</li>
          ))}
        </ul>
      </div>
    ),
  }));

  return (
    <section id="experience" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          index="04"
          eyebrow="Journey"
          title="Experience & education"
          description="Hackathons, projects that shipped, and where I study."
        />
      </div>
      <div className="mx-auto max-w-6xl [&>div]:px-0 md:[&>div]:px-0">
        <Timeline data={data} />
      </div>
    </section>
  );
}
