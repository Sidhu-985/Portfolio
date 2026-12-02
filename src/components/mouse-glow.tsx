"use client";
import { useEffect, useRef } from "react";

/**
 * Colour glow that follows the mouse, behind all content.
 * - A green "lead" glow tracks the cursor.
 * - A canvas paints soft colour along the mouse path that slowly fades away,
 *   so moving the mouse leaves a flowing trail (green → cyan → violet).
 * Most of the page stays black (or white in light mode). On touch screens and
 * with reduced motion only the still corner tints are shown.
 */

// Tweak these to change the look.
const LEAD_ALPHA = 0.3; // strength of the glow right at the cursor
const TRAIL_ALPHA = 0.11; // strength of each dab of colour left behind
const TRAIL_RADIUS = 170; // size of the trail, in CSS pixels
const FADE_MS = 2400; // the trail halves in strength every this many ms (higher = slower fade)
const LIGHT_MODE_SCALE = 0.55; // trail is weaker on a white background
const SCALE = 0.5; // canvas resolution (it's blurry anyway, so half is plenty)

export function MouseGlow() {
  const leadRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const lead = leadRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!lead || !canvas || !ctx) return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) {
      lead.style.display = "none";
      canvas.style.display = "none";
      return;
    }

    const resize = () => {
      canvas.width = Math.ceil(window.innerWidth * SCALE);
      canvas.height = Math.ceil(window.innerHeight * SCALE);
    };
    resize();

    const target = { x: window.innerWidth * 0.7, y: window.innerHeight * 0.3 };
    const pos = { ...target };
    const last = { ...target };
    let hue = 160; // emerald
    let idleSince = performance.now();
    let prevTime = performance.now();
    let fadePending = 0;
    let frame = 0;
    let started = false;

    const dab = (x: number, y: number, alpha: number) => {
      const r = TRAIL_RADIUS * SCALE;
      const g = ctx.createRadialGradient(x * SCALE, y * SCALE, 0, x * SCALE, y * SCALE, r);
      g.addColorStop(0, `hsla(${hue}, 85%, 55%, ${alpha})`);
      g.addColorStop(1, `hsla(${hue}, 85%, 55%, 0)`);
      ctx.fillStyle = g;
      ctx.fillRect(x * SCALE - r, y * SCALE - r, r * 2, r * 2);
    };

    const tick = (now: number) => {
      const dt = Math.min(100, now - prevTime);
      prevTime = now;
      pos.x += (target.x - pos.x) * 0.15;
      pos.y += (target.y - pos.y) * 0.15;
      lead.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;

      // fade what was painted before. The fade is applied in small batches
      // (every ~200 ms) because a canvas can't store very tiny changes: fading a
      // little every frame would leave the trail stuck instead of fading out.
      fadePending += dt;
      if (fadePending >= 200) {
        ctx.globalCompositeOperation = "destination-out";
        ctx.fillStyle = `rgba(0,0,0,${1 - Math.pow(0.5, fadePending / FADE_MS)})`;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.globalCompositeOperation = "source-over";
        fadePending = 0;
      }

      // paint along the path since the last frame
      const dx = pos.x - last.x;
      const dy = pos.y - last.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 0.5) {
        const light = !document.documentElement.classList.contains("dark");
        const alpha = TRAIL_ALPHA * (light ? LIGHT_MODE_SCALE : 1);
        // paint by distance, not by frame, so a slow mouse does not pile up colour
        const steps = Math.min(12, Math.ceil(dist / 20));
        const stepAlpha = alpha * Math.min(1, dist / steps / 20);
        for (let i = 1; i <= steps; i++) dab(last.x + (dx * i) / steps, last.y + (dy * i) / steps, stepAlpha);
        // shift colour as the mouse travels: emerald (160) → cyan (190) → violet (265) and back
        hue = 160 + ((Math.sin(performance.now() / 2500) + 1) / 2) * 105;
        last.x = pos.x;
        last.y = pos.y;
        idleSince = now;
      }

      // stop once the trail has fully faded; restart on the next mouse move
      // (clearRect removes the faint ghost that low-alpha fading always leaves behind)
      if (now - idleSince > FADE_MS * 7) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        frame = 0;
      } else {
        frame = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!started) {
        // first move: jump there instead of sweeping in from the default spot
        pos.x = last.x = e.clientX;
        pos.y = last.y = e.clientY;
        lead.style.opacity = "1";
        started = true;
      }
      if (!frame) {
        prevTime = idleSince = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* still corner tints so the page is never completely flat */}
      <div className="absolute -top-40 -left-40 size-[34rem] rounded-full bg-cyan-500/[0.07] blur-3xl dark:bg-cyan-400/[0.09]" />
      <div className="absolute -right-40 -bottom-40 size-[34rem] rounded-full bg-violet-500/[0.06] blur-3xl dark:bg-violet-500/[0.09]" />

      {/* fading trail */}
      <canvas ref={canvasRef} className="absolute inset-0 size-full blur-2xl" />

      {/* glow at the cursor */}
      <div
        ref={leadRef}
        className="absolute top-0 left-0 size-[24rem] rounded-full opacity-0 blur-2xl transition-opacity duration-700 will-change-transform"
        style={{
          background: `radial-gradient(circle, rgb(52 211 153 / ${LEAD_ALPHA}) 0%, rgb(45 212 191 / ${LEAD_ALPHA * 0.35}) 45%, transparent 70%)`,
        }}
      />
    </div>
  );
}
