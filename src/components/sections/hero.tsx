"use client";
import Image from "next/image";
import { IconArrowDown, IconFileText, IconMapPin, IconSchool } from "@tabler/icons-react";
import { Spotlight } from "@/components/ui/spotlight-new";
import { FlipWords } from "@/components/ui/flip-words";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import { profile } from "@/data/portfolio";

const lightBeam = {
  gradientFirst:
    "radial-gradient(68.54% 68.72% at 55.02% 31.46%, hsla(165, 80%, 40%, .14) 0, hsla(165, 80%, 40%, .04) 50%, hsla(165, 80%, 40%, 0) 80%)",
  gradientSecond:
    "radial-gradient(50% 50% at 50% 50%, hsla(165, 80%, 40%, .10) 0, hsla(165, 80%, 40%, .03) 80%, transparent 100%)",
  gradientThird:
    "radial-gradient(50% 50% at 50% 50%, hsla(165, 80%, 40%, .07) 0, hsla(165, 80%, 40%, .02) 80%, transparent 100%)",
};

const darkBeam = {
  gradientFirst:
    "radial-gradient(68.54% 68.72% at 55.02% 31.46%, hsla(165, 100%, 85%, .10) 0, hsla(165, 100%, 55%, .03) 50%, hsla(165, 100%, 45%, 0) 80%)",
  gradientSecond:
    "radial-gradient(50% 50% at 50% 50%, hsla(165, 100%, 85%, .07) 0, hsla(165, 100%, 55%, .02) 80%, transparent 100%)",
  gradientThird:
    "radial-gradient(50% 50% at 50% 50%, hsla(165, 100%, 85%, .05) 0, hsla(165, 100%, 45%, .02) 80%, transparent 100%)",
};

function PhotoCard() {
  return (
    <div className="relative mx-auto w-full max-w-[22rem] lg:mr-0">
      {/* soft glow behind the card */}
      <div aria-hidden className="absolute -inset-6 rounded-[2rem] bg-emerald-500/15 blur-3xl dark:bg-emerald-400/10" />
      <div className="relative overflow-hidden rounded-3xl border border-neutral-200 bg-white/70 p-3 shadow-xl backdrop-blur dark:border-neutral-800 dark:bg-neutral-900/70">
        <div className="mb-3 flex items-center justify-between px-1 font-mono text-[10px] tracking-wider text-neutral-500 uppercase">
          <span>profile.jpg</span>
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
            Open to work
          </span>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-600">
          {profile.photo ? (
            <Image
              src={profile.photo}
              alt={profile.name}
              fill
              sizes="(min-width: 1024px) 380px, 90vw"
              className="object-cover object-[50%_30%]"
              priority
            />
          ) : (
            <div className="grid size-full place-items-center text-6xl font-bold text-white">{profile.initials}</div>
          )}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-4 pt-16">
            <p className="text-lg font-semibold text-white">{profile.name}</p>
            <p className="text-sm text-neutral-200">{profile.role}</p>
          </div>
        </div>
        <ul className="mt-3 flex flex-wrap gap-2 px-1">
          {profile.photoTags.map((t) => (
            <li
              key={t}
              className="rounded-md border border-neutral-200 px-2 py-1 font-mono text-[10px] tracking-wide text-neutral-600 uppercase dark:border-neutral-800 dark:text-neutral-400"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative w-full overflow-hidden px-5 pt-28 pb-20 lg:flex lg:min-h-svh lg:items-center">
      {/* grid backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background-size:44px_44px] [background-image:linear-gradient(to_right,rgb(0_0_0/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(0_0_0/0.05)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] dark:[background-image:linear-gradient(to_right,rgb(255_255_255/0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.06)_1px,transparent_1px)]"
      />
      <div aria-hidden className="absolute inset-0 z-0 dark:hidden">
        <Spotlight {...lightBeam} />
      </div>
      <div aria-hidden className="absolute inset-0 z-0 hidden dark:block">
        <Spotlight {...darkBeam} />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-600/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] tracking-wider text-emerald-800 uppercase dark:border-emerald-400/30 dark:text-emerald-300">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            {profile.eyebrow}
          </p>
          <h1 className="text-4xl leading-[1.05] font-bold tracking-tight text-balance text-neutral-900 sm:text-6xl lg:text-7xl dark:text-white">
            {profile.headlineLead}{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent dark:from-emerald-300 dark:to-cyan-400">
              {profile.headlineAccent}
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base text-pretty text-neutral-600 sm:text-lg dark:text-neutral-400">
            I&apos;m <span className="font-semibold text-neutral-900 dark:text-white">{profile.name}</span>.{" "}
            {profile.tagline}
          </p>
          <div className="mt-3 min-h-[2em] text-lg font-medium text-neutral-600 sm:text-xl dark:text-neutral-400">
            Lately I&apos;ve been building
            <FlipWords words={profile.flipWords} className="text-emerald-700 dark:text-emerald-400" />
          </div>

          <ul className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs tracking-wide text-neutral-500 uppercase">
            <li className="flex items-center gap-1.5">
              <IconMapPin size={14} /> {profile.location}
            </li>
            <li className="flex items-center gap-1.5">
              <IconSchool size={14} /> {profile.college}
            </li>
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <HoverBorderGradient
              as="a"
              href="#projects"
              containerClassName="rounded-full"
              className="flex items-center gap-2 bg-black px-5 py-2.5 text-sm font-medium text-white"
            >
              Explore my work <IconArrowDown size={16} />
            </HoverBorderGradient>
            <a
              href="#contact"
              className="rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-medium text-neutral-800 transition hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-900"
            >
              Get in touch
            </a>
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium text-neutral-700 underline-offset-4 hover:underline dark:text-neutral-300"
              >
                <IconFileText size={16} /> Résumé
              </a>
            )}
          </div>
        </div>

        <PhotoCard />
      </div>
    </section>
  );
}
