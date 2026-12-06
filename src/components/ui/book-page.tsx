"use client";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";

/**
 * Book flip: the sections are pages stacked in one place on the screen (the
 * "lane"). Scrolling first reads down the current page (if it's taller than
 * the screen), then turns it over like a book page, hinged on the left edge,
 * revealing the next page in the same spot.
 *
 * - Driven directly by the normal page scroll, so the scrollbar, keyboard,
 *   trackpad and touch all work, and scrolling back up turns pages back.
 * - Only `transform` / `opacity` change (GPU, smooth 60 fps); no React
 *   re-render while scrolling.
 * - Nav links (#about, #projects, …) jump to the right page.
 * - No book (a normal scrolling page) for: reduced motion, Save-Data or a slow
 *   connection, and slow phones.
 */

// Tweak these to change the look.
const FLIP_SCROLL = 0.9; // how much scrolling one page turn takes (× screen height)
const MAX_ANGLE = 100; // degrees; past 90 the page is fully turned over
const PERSPECTIVE = 2000; // lower = more dramatic 3D

function canAnimate() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
    deviceMemory?: number;
  };
  if (nav.connection?.saveData) return false;
  if (["slow-2g", "2g", "3g"].includes(nav.connection?.effectiveType ?? "")) return false;
  const phone = window.matchMedia("(pointer: coarse)").matches;
  const slow = (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 2;
  return !(phone && slow);
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export function Book({ pages }: { pages: React.ReactNode[] }) {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => setEnabled(canAnimate()), []);

  if (!enabled) {
    return (
      <main>
        {pages.map((page, i) => (
          <React.Fragment key={i}>{page}</React.Fragment>
        ))}
      </main>
    );
  }
  return <BookLane pages={pages} />;
}

function BookLane({ pages }: { pages: React.ReactNode[] }) {
  const outerRef = useRef<HTMLElement>(null);
  const laneRef = useRef<HTMLDivElement>(null);
  const pageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const shadeRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const outer = outerRef.current;
    const lane = laneRef.current;
    if (!outer || !lane) return;
    document.documentElement.dataset.book = "on";

    // where each page's scroll segment starts, and how far its content scrolls
    let starts: number[] = [];
    let overflows: number[] = [];
    let flip = 0;
    let current = -1;
    let frame = 0;

    const measure = () => {
      const laneH = lane.clientHeight;
      flip = laneH * FLIP_SCROLL;
      overflows = contentRefs.current.map((c) => Math.max(0, (c?.scrollHeight ?? 0) - laneH));
      starts = [];
      let total = 0;
      overflows.forEach((o, i) => {
        starts.push(total);
        total += o + (i < pages.length - 1 ? flip : 0);
      });
      outer.style.height = `${total + laneH}px`;
    };

    const update = () => {
      frame = 0;
      const s = window.scrollY - outer.offsetTop;
      const turns = pages.map((_, i) =>
        i < pages.length - 1 ? clamp01((s - starts[i] - overflows[i]) / flip) : 0,
      );
      // the page you're on: the first one that hasn't turned past halfway
      const active = Math.max(0, turns.findIndex((t) => t < 0.5));
      pages.forEach((_, i) => {
        const page = pageRefs.current[i];
        const content = contentRefs.current[i];
        const shade = shadeRefs.current[i];
        if (!page || !content || !shade) return;
        const turn = turns[i];
        const read = Math.min(Math.max(s - starts[i], 0), overflows[i]);
        // only the page on top and the one being revealed under it are shown
        const visible = turn < 1 && (i === 0 || turns[i - 1] > 0);
        page.style.visibility = visible ? "visible" : "hidden";
        page.style.transform = turn > 0 ? `perspective(${PERSPECTIVE}px) rotateY(${-MAX_ANGLE * turn}deg)` : "";
        page.style.opacity = String(1 - clamp01((turn - 0.8) / 0.2));
        // a flat page is see-through (the colour glow shows); a turning page is paper
        page.dataset.turning = turn > 0 ? "true" : "false";
        content.style.transform = `translate3d(0, ${-read}px, 0)`;
        shade.style.opacity = String(turn * 0.6);
      });
      if (active !== current) {
        current = active;
        const id = pageRefs.current[active]?.querySelector("[id]")?.id;
        if (id) window.dispatchEvent(new CustomEvent("book:page", { detail: `#${id}` }));
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const remeasure = () => {
      measure();
      update();
    };

    // nav / button links (#about …) go to the start of that page
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href^="#"]');
      const id = a?.getAttribute("href")?.slice(1);
      if (!id) return;
      const i = pageRefs.current.findIndex((p) => p?.querySelector(`#${CSS.escape(id)}`));
      if (i < 0) return;
      e.preventDefault();
      window.scrollTo({ top: outer.offsetTop + starts[i], behavior: "smooth" });
      history.replaceState(null, "", `#${id}`);
    };

    remeasure();
    const ro = new ResizeObserver(remeasure);
    contentRefs.current.forEach((c) => c && ro.observe(c));
    ro.observe(lane);
    window.addEventListener("scroll", schedule, { passive: true });
    document.addEventListener("click", onClick);
    return () => {
      delete document.documentElement.dataset.book;
      ro.disconnect();
      window.removeEventListener("scroll", schedule);
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(frame);
    };
  }, [pages]);

  return (
    <main ref={outerRef} className="relative">
      <div ref={laneRef} className="sticky top-0 h-svh overflow-hidden">
        {pages.map((page, i) => (
          <div
            key={i}
            ref={(el) => {
              pageRefs.current[i] = el;
            }}
            className="absolute inset-0 overflow-hidden [backface-visibility:hidden] data-[turning=true]:bg-background"
            style={{ zIndex: pages.length - i, transformOrigin: "0% 50%", visibility: i === 0 ? "visible" : "hidden" }}
          >
            <div
              ref={(el) => {
                contentRefs.current[i] = el;
              }}
            >
              {page}
            </div>
            {/* shadow that deepens as the page turns away from the light */}
            <div
              ref={(el) => {
                shadeRefs.current[i] = el;
              }}
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black via-black/40 to-transparent opacity-0"
            />
          </div>
        ))}
      </div>
    </main>
  );
}
