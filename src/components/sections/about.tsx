"use client";
import { useRef } from "react";
import { useInView } from "motion/react";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { about, skills } from "@/data/portfolio";
import { SectionHeading } from "./section-heading";

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  // Start the word-by-word animation only once the section is on screen.
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });

  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading index="02" eyebrow="About" title="A bit about me" />
      <div className="grid gap-12 md:grid-cols-5">
        <div ref={ref} className="md:col-span-3">
          <div className="min-h-[7rem]">
            {inView ? (
              <TextGenerateEffect words={about.intro} className="[&_div]:text-xl md:[&_div]:text-2xl" />
            ) : (
              <p className="sr-only">{about.intro}</p>
            )}
          </div>
          {about.paragraphs.map((p) => (
            <p key={p} className="mt-5 leading-relaxed text-neutral-600 dark:text-neutral-400">
              {p}
            </p>
          ))}
        </div>

        <div className="md:col-span-2">
          <h3 className="mb-4 font-mono text-xs tracking-widest text-neutral-500 uppercase">Toolbox</h3>
          <div className="space-y-5">
            {skills.map((s) => (
              <div key={s.group}>
                <p className="mb-2 text-sm font-semibold text-neutral-900 dark:text-white">{s.group}</p>
                <ul className="flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-neutral-200 bg-white px-3 py-1 text-sm text-neutral-700 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
