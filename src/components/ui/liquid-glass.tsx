"use client";
import React, { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Liquid glass: a pill that bends whatever scrolls underneath it, like a thick
 * piece of glass. The edges refract the page (with a slight rainbow split at
 * the rim), the middle stays clear.
 *
 * How it works: we draw a "displacement map" for the exact size and shape of
 * the element on a canvas, then use it in an SVG filter applied as a
 * `backdrop-filter`. Only Chromium browsers (Chrome, Edge, Brave, Opera)
 * support SVG backdrop filters, so everyone else (Safari, Firefox), phones,
 * slow devices and people who ask for reduced transparency get the normal
 * frosted-glass look instead.
 */

// Tweak these to change the look.
const REFRACTION = 34; // how strongly the edges bend the page (px at the rim ≈ half this)
const EDGE = 20; // how far in from the edge the bending reaches (px)
const BLUR = 1.5; // frost inside the glass
const SATURATION = 1.5; // colour boost of what's seen through the glass
const SPLIT = 0.08; // rainbow split at the rim (0 = none)

function canUseLiquidGlass() {
  const brands =
    (navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands ?? [];
  const chromium = brands.some((b) => b.brand === "Chromium");
  const phone = window.matchMedia("(pointer: coarse)").matches;
  const slow = (navigator.hardwareConcurrency ?? 8) <= 4;
  const reduced = window.matchMedia("(prefers-reduced-transparency: reduce)").matches;
  return chromium && !phone && !slow && !reduced;
}

/** Red = sideways shift, green = up/down shift, 128 = no shift. */
function makeDisplacementMap(w: number, h: number, radius: number) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  const img = ctx.createImageData(w, h);
  const r = Math.min(radius, w / 2, h / 2);
  const edge = Math.min(EDGE, h / 2);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5;
      const py = y + 0.5;
      // distance to the rounded edge, and the direction pointing inwards
      const cx = Math.min(Math.max(px, r), w - r);
      const cy = Math.min(Math.max(py, r), h - r);
      const vx = px - cx;
      const vy = py - cy;
      const len = Math.hypot(vx, vy);
      let dist: number;
      let nx = 0;
      let ny = 0;
      if (len > 0) {
        dist = r - len;
        nx = -vx / len;
        ny = -vy / len;
      } else {
        const toLeft = px, toRight = w - px, toTop = py, toBottom = h - py;
        dist = Math.min(toLeft, toRight, toTop, toBottom);
        if (dist === toLeft) nx = 1;
        else if (dist === toRight) nx = -1;
        else if (dist === toTop) ny = 1;
        else ny = -1;
      }
      // strongest right at the rim, fading to nothing towards the middle
      const t = dist < edge ? 1 - Math.max(dist, 0) / edge : 0;
      const strength = t * t;
      const i = (y * w + x) * 4;
      img.data[i] = 128 + nx * strength * 127;
      img.data[i + 1] = 128 + ny * strength * 127;
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL();
}

/** Colour matrix that keeps one colour channel (0 red, 1 green, 2 blue) and the alpha. */
const keep = (channel: 0 | 1 | 2) =>
  ["1 0 0 0 0", "0 1 0 0 0", "0 0 1 0 0"]
    .map((row, c) => (c === channel ? row : "0 0 0 0 0"))
    .concat("0 0 0 1 0")
    .join("  ");

export function LiquidGlass({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [map, setMap] = useState<{ url: string; w: number; h: number } | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !canUseLiquidGlass()) return;
    let lastSize = "";
    const build = () => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const size = `${w}x${h}`;
      if (!w || !h || size === lastSize) return;
      lastSize = size;
      const radius = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
      const url = makeDisplacementMap(w, h, radius);
      if (url) setMap({ url, w, h });
    };
    build();
    const observer = new ResizeObserver(build);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // a new id per size makes the browser pick up the new map straight away
  const filterId = map ? `liquid-${uid}-${map.w}x${map.h}` : undefined;
  const channels: [0 | 1 | 2, number][] = [
    [0, REFRACTION],
    [1, REFRACTION * (1 - SPLIT)],
    [2, REFRACTION * (1 - SPLIT * 2)],
  ];

  return (
    <>
      {map && (
        <svg aria-hidden width="0" height="0" className="pointer-events-none absolute">
          <filter
            id={filterId}
            x="0"
            y="0"
            width={map.w}
            height={map.h}
            filterUnits="userSpaceOnUse"
            primitiveUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur in="SourceGraphic" stdDeviation={BLUR} result="frost" />
            <feImage href={map.url} x="0" y="0" width={map.w} height={map.h} preserveAspectRatio="none" result="map" />
            {channels.map(([c, scale]) => (
              <React.Fragment key={c}>
                <feDisplacementMap
                  in="frost"
                  in2="map"
                  scale={scale}
                  xChannelSelector="R"
                  yChannelSelector="G"
                  result={`bent${c}`}
                />
                <feColorMatrix in={`bent${c}`} type="matrix" values={keep(c)} result={`only${c}`} />
              </React.Fragment>
            ))}
            <feComposite in="only0" in2="only1" operator="arithmetic" k2="1" k3="1" result="rg" />
            <feComposite in="rg" in2="only2" operator="arithmetic" k2="1" k3="1" result="rgb" />
            <feColorMatrix in="rgb" type="saturate" values={String(SATURATION)} />
          </filter>
        </svg>
      )}
      <div
        ref={ref}
        data-liquid={map ? "on" : "off"}
        className={className}
        style={map ? { backdropFilter: `url(#${filterId})` } : undefined}
      >
        {children}
      </div>
    </>
  );
}

/** Shine along the rim, shared by the glass and its fallback. */
export const glassShine = cn(
  "shadow-[inset_0_1px_0_rgb(255_255_255/0.7),inset_0_-1px_0_rgb(255_255_255/0.25),0_10px_30px_-10px_rgb(0_0_0/0.25)]",
  "dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.18),inset_0_-1px_0_rgb(52_211_153/0.12),0_10px_30px_-10px_rgb(0_0_0/0.6)]",
);
