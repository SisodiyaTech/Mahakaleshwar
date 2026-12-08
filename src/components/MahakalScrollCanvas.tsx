"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowRight, ExternalLink } from "lucide-react";
import { OFFICIAL_PORTALS } from "@/data/ujjainData";

const FRAME_PATHS: string[] = Array.from(
  { length: 210 },
  (_, i) => `/frames/ezgif-frame-${String(i + 1).padStart(3, "0")}.jpg`
);

const TOTAL_FRAMES = FRAME_PATHS.length;

function getFramePath(index: number): string {
  return FRAME_PATHS[index] ?? FRAME_PATHS[0];
}

const BEAT_LABELS = ["Intro", "Presence", "Bhasma Aarti", "Mahakal Lok", "Begin"];

export default function MahakalScrollCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(TOTAL_FRAMES).fill(null)
  );
  const exactFrameRef = useRef(0);
  const rafIdRef = useRef<number | null>(null);
  const [heroReady, setHeroReady] = useState(false);
  const [activeBeat, setActiveBeat] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Lenis already provides silky scroll inertia; use scrollYProgress directly
  // to avoid double-smoothing phase jitter / trembling on hero & canvas.
  const smoothProgress = scrollYProgress;

  useMotionValueEvent(smoothProgress, "change", (v) => {
    if (v < 0.16) setActiveBeat(0);
    else if (v < 0.40) setActiveBeat(1);
    else if (v < 0.62) setActiveBeat(2);
    else if (v < 0.83) setActiveBeat(3);
    else setActiveBeat(4);
  });

  // 1. Hero (0% - 16%)
  const heroOpacity = useTransform(smoothProgress, [0, 0.1, 0.16], [1, 1, 0]);
  const heroY = useTransform(smoothProgress, [0, 0.16], [0, -36]);

  // 2. Sacred Presence (16% - 40%)
  const presenceOpacity = useTransform(
    smoothProgress,
    [0.14, 0.21, 0.34, 0.40],
    [0, 1, 1, 0]
  );
  const presenceX = useTransform(smoothProgress, [0.14, 0.22], [-36, 0]);

  // 3. Bhasma Aarti (40% - 62%)
  const aartiOpacity = useTransform(
    smoothProgress,
    [0.39, 0.46, 0.56, 0.62],
    [0, 1, 1, 0]
  );
  const aartiX = useTransform(smoothProgress, [0.39, 0.47], [36, 0]);

  // 4. Mahakal Lok & Spirit of Ujjain (62% - 83%)
  const lokOpacity = useTransform(
    smoothProgress,
    [0.61, 0.68, 0.77, 0.83],
    [0, 1, 1, 0]
  );
  const lokX = useTransform(smoothProgress, [0.61, 0.69], [-36, 0]);

  // 5. Final Settle & CTA (83% - 100%)
  const finalOpacity = useTransform(smoothProgress, [0.82, 0.89, 1], [0, 1, 1]);
  const finalY = useTransform(smoothProgress, [0.82, 0.9], [32, 0]);

  const drawSingleImage = (
    ctx: CanvasRenderingContext2D,
    img: HTMLImageElement,
    width: number,
    height: number,
    alpha: number
  ) => {
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = width / height;

    let drawWidth = width;
    let drawHeight = height;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      drawWidth = width;
      drawHeight = width / imgRatio;
      offsetY = (height - drawHeight) / 2;
    } else {
      drawHeight = height;
      drawWidth = height * imgRatio;
      offsetX = (width - drawWidth) / 2;
    }

    ctx.globalAlpha = alpha;
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  const findNearestLoaded = (targetIdx: number): HTMLImageElement | null => {
    const direct = imagesRef.current[targetIdx];
    if (direct && direct.complete && direct.naturalWidth > 0) return direct;
    for (let offset = 1; offset < 20; offset++) {
      const prev = imagesRef.current[targetIdx - offset];
      if (prev && prev.complete && prev.naturalWidth > 0) return prev;
      const next = imagesRef.current[targetIdx + offset];
      if (next && next.complete && next.naturalWidth > 0) return next;
    }
    return null;
  };

  // Smooth crossfaded frame rendering for buttery 60fps transitions
  const drawBlendedFrame = (exactIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const baseIdx = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.floor(exactIndex)));
    const nextIdx = Math.min(TOTAL_FRAMES - 1, baseIdx + 1);
    const blend = exactIndex - baseIdx;

    const baseImg = findNearestLoaded(baseIdx);
    if (!baseImg) return;
    const nextImg = findNearestLoaded(nextIdx);

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 2);

    if (
      canvas.width !== Math.floor(width * dpr) ||
      canvas.height !== Math.floor(height * dpr)
    ) {
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#090909";
    ctx.fillRect(0, 0, width, height);

    drawSingleImage(ctx, baseImg, width, height, 1);

    if (nextImg && nextImg !== baseImg && blend > 0.01) {
      drawSingleImage(ctx, nextImg, width, height, blend);
    }

    ctx.globalAlpha = 1;
  };

  // Progressive frame preloader
  useEffect(() => {
    let cancelled = false;

    const loadFrame = (idx: number): Promise<void> =>
      new Promise((resolve) => {
        if (imagesRef.current[idx]) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = "async";
        img.src = getFramePath(idx);
        img.onload = () => {
          if (!cancelled) {
            imagesRef.current[idx] = img;
            if (idx === 0) {
              setHeroReady(true);
              drawBlendedFrame(0);
            }
          }
          resolve();
        };
        img.onerror = () => resolve();
      });

    async function preloadSequence() {
      await loadFrame(0);

      const coarseIndices: number[] = [];
      for (let i = 4; i < TOTAL_FRAMES; i += 4) {
        coarseIndices.push(i);
      }
      for (let i = 0; i < coarseIndices.length; i += 8) {
        if (cancelled) break;
        await Promise.all(coarseIndices.slice(i, i + 8).map(loadFrame));
      }

      const remaining: number[] = [];
      for (let i = 1; i < TOTAL_FRAMES; i++) {
        if (!imagesRef.current[i]) remaining.push(i);
      }
      for (let i = 0; i < remaining.length; i += 8) {
        if (cancelled) break;
        await Promise.all(remaining.slice(i, i + 8).map(loadFrame));
      }
    }

    preloadSequence();

    const handleResize = () => drawBlendedFrame(exactFrameRef.current);
    window.addEventListener("resize", handleResize);

    return () => {
      cancelled = true;
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Bind smoothed scroll progress to blended canvas frame rendering (1 draw per rAF)
  useEffect(() => {
    const unsubscribe = smoothProgress.on("change", (latest) => {
      const clamped = Math.max(0, Math.min(1, latest));
      const exactIndex = clamped * (TOTAL_FRAMES - 1);
      exactFrameRef.current = exactIndex;
      if (rafIdRef.current !== null) return;
      rafIdRef.current = requestAnimationFrame(() => {
        rafIdRef.current = null;
        drawBlendedFrame(exactFrameRef.current);
      });
    });
    return () => {
      unsubscribe();
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [smoothProgress]);

  return (
    <section
      id="overview"
      ref={containerRef}
      className="relative h-[460vh] sm:h-[580vh] lg:h-[700vh] bg-[#090909]"
      aria-label="Mahakaleshwar Scrollytelling Journey"
    >
      <div className="sticky top-0 h-[100dvh] min-h-[540px] w-full overflow-hidden bg-[#090909]">
        {/* Subtle Warm Radial Glow Behind Hero */}
        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, rgba(27, 19, 13, 0.72) 0%, rgba(9, 9, 9, 0.96) 75%)",
          }}
        />

        {/* Minimal Preloader Shimmer before Frame 000 paints */}
        {!heroReady && (
          <div className="absolute inset-0 z-15 flex flex-col items-center justify-center gap-3 pointer-events-none">
            <span className="font-serif text-2xl tracking-[0.35em] text-[#C6A66B]/80 animate-pulse">
              MAHAKAL
            </span>
          </div>
        )}

        {/* HTML5 Image Sequence Canvas */}
        <canvas
          ref={canvasRef}
          className={`relative z-10 h-full w-full block transition-opacity duration-1000 ${
            heroReady ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Seamless Edge Vignette & Readability Scrim */}
        <div
          className="pointer-events-none absolute inset-0 z-20"
          style={{
            background:
              "linear-gradient(180deg, rgba(9,9,9,0.55) 0%, rgba(9,9,9,0.08) 25%, rgba(9,9,9,0.16) 70%, #090909 100%), radial-gradient(ellipse at center, transparent 48%, rgba(9,9,9,0.72) 100%)",
          }}
        />

        {/* ================= STORYTELLING BEATS ================= */}
        <div className="pointer-events-none absolute inset-0 z-30 max-w-7xl mx-auto px-4 sm:px-10 lg:px-16">
          {/* BEAT 1: HERO / INTRO */}
          <motion.div
            style={{ opacity: heroOpacity, y: heroY, willChange: "transform, opacity" }}
            className={`absolute inset-0 flex flex-col items-center justify-center text-center px-5 transform-gpu ${
              activeBeat === 0 ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            <span className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.35em] text-[#C6A66B] mb-4">
              Ujjain • Madhya Pradesh • India
            </span>
            <h1 className="font-serif text-5xl sm:text-8xl lg:text-[7.5rem] font-semibold tracking-tight leading-none heading-ivory-gold">
              MAHAKAL
            </h1>
            <p className="font-serif italic text-2xl sm:text-3xl text-[#F5F0E7]/90 mt-3 tracking-wide">
              Beyond Time.
            </p>
            <p className="mt-4 max-w-xl text-sm sm:text-base text-white/65 leading-relaxed">
              Discover the timeless spiritual experience of Mahakaleshwar Jyotirlinga, Ujjain.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#explore-ujjain"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-xs sm:text-sm font-semibold tracking-wide text-[#090909] bg-gradient-to-r from-[#C6A66B] to-[#B87535] hover:brightness-110 transition-all shadow-[0_0_30px_rgba(198,166,107,0.28)]"
              >
                <span>Explore Mahakal</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="absolute bottom-6 sm:bottom-10 flex flex-col items-center gap-2 text-white/50">
              <span className="text-[10px] uppercase tracking-[0.3em]">
                Scroll to Journey
              </span>
              <ArrowDown className="w-3.5 h-3.5 text-[#C6A66B] animate-bounce" />
            </div>
          </motion.div>

          {/* BEAT 2: THE SACRED PRESENCE */}
          <motion.div
            style={{ opacity: presenceOpacity, x: presenceX, willChange: "transform, opacity" }}
            className="absolute inset-x-4 bottom-6 sm:inset-x-auto sm:inset-y-0 sm:left-10 lg:left-16 flex items-end sm:items-center sm:max-w-lg pointer-events-none transform-gpu"
          >
            <div className="w-full rounded-2xl sm:rounded-3xl bg-[#090909]/75 backdrop-blur-md border border-[#C6A66B]/20 p-5 sm:p-9 shadow-2xl">
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#C6A66B] font-semibold">
                01 • Jyotirlinga Heritage
              </span>
              <h2 className="font-serif text-2xl sm:text-5xl font-semibold tracking-tight text-[#F5F0E7] mt-1.5 sm:mt-2 leading-[1.08]">
                A timeless presence.
              </h2>
              <p className="mt-3 sm:mt-4 text-sm sm:text-base text-white/70 leading-relaxed">
                One of the twelve revered Jyotirlingas, Mahakaleshwar holds a special place in the spiritual heart of India.
              </p>
              <p className="mt-2.5 text-xs sm:text-sm text-white/60 leading-relaxed">
                Discover the history, devotion, and traditions that make Ujjain a sacred destination.
              </p>
            </div>
          </motion.div>

          {/* BEAT 3: BHASMA AARTI EXPERIENCE */}
          <motion.div
            style={{ opacity: aartiOpacity, x: aartiX, willChange: "transform, opacity" }}
            className={`absolute inset-x-4 bottom-6 sm:inset-x-auto sm:inset-y-0 sm:right-10 lg:right-16 flex items-end sm:items-center sm:max-w-lg transform-gpu ${
              activeBeat === 2 ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            <div className="w-full rounded-2xl sm:rounded-3xl bg-[#090909]/80 backdrop-blur-md border border-[#B87535]/30 p-5 sm:p-9 shadow-2xl">
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#B87535] font-semibold">
                02 • Pre-Dawn Sacred Ritual
              </span>
              <h2 className="font-serif text-2xl sm:text-5xl font-semibold tracking-tight text-[#F5F0E7] mt-1.5 sm:mt-2 leading-[1.08]">
                An experience beyond words.
              </h2>
              <ul className="mt-3 sm:mt-4 space-y-2 text-xs sm:text-sm text-white/70">
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#C6A66B] shrink-0" />
                  <span>Discover the significance of the sacred Bhasma Aarti.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#C6A66B] shrink-0" />
                  <span>Explore the ritual, visitor guidelines, and important information.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#C6A66B] shrink-0" />
                  <span>Prepare for your darshan with verified official information.</span>
                </li>
              </ul>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href="#bhasma-aarti"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-[#F5F0E7] bg-[#15120F] gold-border-glow"
                >
                  <span>Explore Bhasma Aarti</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C6A66B]" />
                </a>
                <a
                  href={OFFICIAL_PORTALS.templeCommittee}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[#C6A66B] hover:text-[#F5F0E7] transition-colors"
                >
                  <span>Official Portal</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* BEAT 4: MAHAKAL LOK & SPIRIT OF UJJAIN */}
          <motion.div
            style={{ opacity: lokOpacity, x: lokX, willChange: "transform, opacity" }}
            className="absolute inset-x-4 bottom-6 sm:inset-x-auto sm:inset-y-0 sm:left-10 lg:left-16 flex items-end sm:items-center sm:max-w-lg pointer-events-none transform-gpu"
          >
            <div className="w-full rounded-2xl sm:rounded-3xl bg-[#090909]/75 backdrop-blur-md border border-[#C6A66B]/20 p-5 sm:p-9 shadow-2xl">
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#C6A66B] font-semibold">
                03 • Sacred Corridor &amp; Ghats
              </span>
              <h2 className="font-serif text-2xl sm:text-5xl font-semibold tracking-tight text-[#F5F0E7] mt-1.5 sm:mt-2 leading-[1.08]">
                Discover the spirit of Ujjain.
              </h2>
              <p className="mt-3 sm:mt-4 text-sm sm:text-base text-white/70 leading-relaxed">
                Explore the magnificent architecture of Mahakal Lok, its sculpted corridors, and sacred surroundings.
              </p>
              <p className="mt-2.5 text-xs sm:text-sm text-white/60 leading-relaxed">
                From Ram Ghat to Harsiddhi Mata, Kal Bhairav, Mangalnath, and Sandipani Ashram — every destination has a story.
              </p>
            </div>
          </motion.div>

          {/* BEAT 5: FINAL SETTLE & PLAN YOUR VISIT */}
          <motion.div
            style={{ opacity: finalOpacity, y: finalY, willChange: "transform, opacity" }}
            className={`absolute inset-0 flex flex-col items-center justify-center text-center px-5 transform-gpu ${
              activeBeat === 4 ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#C6A66B] font-semibold mb-3">
              Avantika • City of Temples
            </span>
            <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight heading-ivory-gold max-w-3xl leading-[1.05]">
              Your journey begins in Ujjain.
            </h2>
            <p className="mt-4 max-w-xl text-sm sm:text-base text-white/70 leading-relaxed">
              Explore sacred destinations, discover places to stay, and plan your visit.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#explore-ujjain"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-xs sm:text-sm font-semibold text-[#090909] bg-gradient-to-r from-[#C6A66B] to-[#B87535] hover:brightness-110 transition-all shadow-[0_0_28px_rgba(198,166,107,0.3)]"
              >
                <span>Explore Ujjain</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#stay"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-xs sm:text-sm font-semibold text-[#F5F0E7] bg-[#15120F]/90 gold-border-glow"
              >
                <span>Find a Place to Stay</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Subtle Chapter Progress Indicator (Desktop Right Edge, scoped to canvas) */}
        <div
          aria-hidden="true"
          className="hidden lg:flex absolute right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2.5 pointer-events-none"
        >
          {BEAT_LABELS.map((label, idx) => (
            <div key={label} className="flex items-center gap-2">
              <span
                className={`text-[10px] uppercase tracking-[0.2em] transition-opacity duration-300 ${
                  activeBeat === idx ? "opacity-80 text-[#C6A66B]" : "opacity-0"
                }`}
              >
                {label}
              </span>
              <span
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeBeat === idx
                    ? "w-5 bg-[#C6A66B]"
                    : "w-1.5 bg-white/25"
                }`}
              />
            </div>
          ))}
        </div>

        {/* Minimal Scroll Progress Hairline */}
        <div className="absolute bottom-0 inset-x-0 z-40 h-[2px] bg-white/[0.06]">
          <motion.div
            style={{ scaleX: smoothProgress, transformOrigin: "left" }}
            className="h-full bg-gradient-to-r from-[#C6A66B] to-[#B87535]"
          />
        </div>
      </div>
    </section>
  );
}
