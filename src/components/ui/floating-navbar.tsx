"use client";
import React, { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";
import { cn } from "@/lib/utils";
import { LiquidGlass, glassShine } from "@/components/ui/liquid-glass";

export const FloatingNav = ({
  navItems,
  className,
  action,
  brand,
}: {
  navItems: {
    name: string;
    link: string;
    icon?: React.ReactNode;
  }[];
  className?: string;
  /** Replaces the demo "Login" button (e.g. a theme toggle). */
  action?: React.ReactNode;
  /** Portfolio tweak: small logo/monogram shown at the left on wider screens. */
  brand?: React.ReactNode;
}) => {
  const { scrollYProgress } = useScroll();
  // Portfolio tweak: visible at the top of the page, hides while scrolling down.
  const [visible, setVisible] = useState(true);
  // Portfolio tweak: highlight the link of the section currently on screen.
  const [active, setActive] = useState(navItems[0]?.link);

  useEffect(() => {
    const sections = navItems
      .map((i) => document.querySelector<HTMLElement>(i.link))
      .filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        // in book mode the book reports the page instead (see book-page.tsx)
        if (document.documentElement.dataset.book) return;
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((el) => observer.observe(el));
    const onBookPage = (e: Event) => setActive((e as CustomEvent<string>).detail);
    window.addEventListener("book:page", onBookPage);
    return () => {
      observer.disconnect();
      window.removeEventListener("book:page", onBookPage);
    };
  }, [navItems]);

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    if (typeof current === "number") {
      const direction = current - scrollYProgress.getPrevious()!;

      if (scrollYProgress.get() < 0.05) {
        setVisible(true);
      } else {
        if (direction < 0) {
          setVisible(true);
        } else {
          setVisible(false);
        }
      }
    }
  });

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{
          opacity: 1,
          y: -100,
        }}
        animate={{
          y: visible ? 0 : -100,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          duration: 0.2,
        }}
        className={cn(
          "flex w-fit max-w-[calc(100vw-1rem)] fixed top-4 sm:top-6 inset-x-0 mx-auto z-[5000] items-center justify-center",
          className
        )}
      >
        {/* Portfolio tweak: liquid glass menu (falls back to frosted glass) */}
        <LiquidGlass
          className={cn(
            "flex items-center justify-center gap-2 rounded-full border border-white/60 px-2 py-1.5 dark:border-white/10",
            "bg-white/80 backdrop-blur-md dark:bg-black/50",
            "data-[liquid=on]:bg-white/25 data-[liquid=on]:backdrop-blur-none dark:data-[liquid=on]:bg-black/20",
            glassShine
          )}
        >
          {brand && (
            <>
              <div className="hidden pl-1 md:block">{brand}</div>
              <div className="hidden h-5 w-px bg-neutral-200 md:block dark:bg-white/10" />
            </>
          )}
          {/* Nav items container */}
          <div className="flex items-center gap-1">
            {navItems.map((navItem, idx: number) => (
              <a
                key={`link-${idx}`}
                href={navItem.link}
                aria-label={navItem.name}
                aria-current={active === navItem.link ? "location" : undefined}
                className={cn(
                  "relative flex items-center gap-1 rounded-full px-3 py-2 text-sm sm:px-4 font-medium text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-white/10 dark:hover:text-white",
                  active === navItem.link &&
                    "bg-emerald-500/10 text-emerald-800 hover:bg-emerald-500/15 dark:bg-emerald-400/10 dark:text-emerald-300"
                )}
              >
                <span className="block sm:hidden">{navItem.icon}</span>
                <span className="hidden sm:block">{navItem.name}</span>
              </a>
            ))}
          </div>

          {/* Divider */}
          <div className="h-5 w-px bg-neutral-200 dark:bg-white/10" />

          {action}
        </LiquidGlass>
      </motion.div>
    </AnimatePresence>
  );
};
