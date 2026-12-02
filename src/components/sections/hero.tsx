"use client";
import Image from "next/image";
import { IconArrowDown, IconMapPin } from "@tabler/icons-react";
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

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-svh w-full items-center justify-center overflow-hidden px-5 pt-24 pb-16"
    >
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

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        <div className="mb-6 grid size-28 place-items-center sm:size-32 overflow-hidden rounded-full bg-gradient-to-br from-emerald-400 to-cyan-600 p-[3px] shadow-lg shadow-emerald-500/20">
          <div className="grid size-full place-items-center overflow-hidden rounded-full bg-background text-2xl font-bold text-neutral-900 dark:text-white">
            {profile.photo ? (
              <Image src={profile.photo} alt={profile.name} width={256} height={256} sizes="128px" className="size-full object-cover object-[50%_35%]" priority />
            ) : (
              profile.initials
            )}
          </div>
        </div>

        <p className="mb-3 text-sm font-medium tracking-wide text-emerald-700 uppercase dark:text-emerald-400">
          {profile.role}
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-balance text-neutral-900 sm:text-6xl dark:text-white">
          Hi, I&apos;m {profile.name}
        </h1>
        <div className="mt-4 min-h-[2.5em] text-2xl font-semibold text-neutral-600 sm:text-4xl dark:text-neutral-400">
          I build
          <FlipWords
            words={profile.flipWords}
            className="text-emerald-700 dark:text-emerald-400"
          />
        </div>
        <p className="mt-4 max-w-xl text-base text-pretty text-neutral-600 sm:text-lg dark:text-neutral-400">
          {profile.tagline}
        </p>
        <p className="mt-3 flex items-center gap-1 text-sm text-neutral-500">
          <IconMapPin size={16} /> {profile.location}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <HoverBorderGradient
            as="a"
            href="#projects"
            containerClassName="rounded-full"
            className="flex items-center gap-2 bg-black px-5 py-2.5 text-sm font-medium text-white"
          >
            See my work <IconArrowDown size={16} />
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
              className="rounded-full px-5 py-2.5 text-sm font-medium text-neutral-700 underline-offset-4 hover:underline dark:text-neutral-300"
            >
              Résumé
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
