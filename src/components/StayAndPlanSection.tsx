"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Building2, Compass, Info, MapPin } from "lucide-react";
import { SAMPLE_STAYS, StayListing, TRAVEL_ESSENTIALS } from "@/data/ujjainData";

gsap.registerPlugin(ScrollTrigger);

const STAY_FILTERS: ("All" | StayListing["category"])[] = [
  "All",
  "Hotels",
  "Guest Houses",
  "Dharamshalas",
];

export default function StayAndPlanSection() {
  const [filter, setFilter] = useState<"All" | StayListing["category"]>("All");
  const rootRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const isFirstFilterRender = useRef(true);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const delay = Number(el.dataset.delay ?? 0);
        gsap.from(el, {
          opacity: 0,
          y: 20,
          duration: 0.55,
          delay,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (isFirstFilterRender.current) {
      isFirstFilterRender.current = false;
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".stay-card",
        { opacity: 0, scale: 0.96, y: 10 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.28,
          stagger: 0.04,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    }, gridRef);
    return () => ctx.revert();
  }, [filter]);

  const filteredStays =
    filter === "All"
      ? SAMPLE_STAYS
      : SAMPLE_STAYS.filter((s) => s.category === filter);

  return (
    <div ref={rootRef}>
      {/* STAY / ACCOMMODATION (DEMO LISTINGS) */}
      <section
        id="stay"
        className="py-24 sm:py-32 bg-gradient-to-b from-[#090909] via-[#15120F]/60 to-[#090909] border-t border-white/[0.06]"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B87535]/15 border border-[#B87535]/35 text-[11px] font-semibold uppercase tracking-widest text-[#C6A66B] mb-3">
                <Info className="w-3.5 h-3.5" />
                <span>Sample Demo Listings — Illustrative Only</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight heading-ivory-gold leading-[1.08]">
                Places to Stay in Ujjain
              </h2>
              <p className="mt-3 text-sm sm:text-base text-white/65 leading-relaxed">
                Choose between heritage hotels, quiet pilgrim guest houses, and traditional dharamshalas near the temple corridor.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {STAY_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                    filter === cat
                      ? "bg-[#C6A66B] text-[#090909]"
                      : "bg-[#15120F] text-white/70 border border-white/10 hover:border-[#C6A66B]/40"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStays.map((stay) => (
              <div
                key={stay.id}
                className="stay-card rounded-2xl bg-[#15120F]/95 border border-white/[0.08] gold-border-glow p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#C6A66B]">
                      <Building2 className="w-3.5 h-3.5" />
                      {stay.category}
                    </span>
                    <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-white/[0.06] text-white/60">
                      Demo Data
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-medium text-[#F5F0E7]">
                    {stay.name}
                  </h3>
                  <p className="mt-1 text-xs text-white/55 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#B87535]" />
                    {stay.area}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {stay.highlights.map((h) => (
                      <li
                        key={h}
                        className="text-[11px] px-2.5 py-1 rounded-lg bg-[#090909] border border-white/[0.06] text-white/65"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs">
                  <span className="text-[#C6A66B] font-semibold">
                    {stay.indicativeRange}
                  </span>
                  <span className="text-white/45">No live booking</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PLAN YOUR VISIT / TRAVEL ESSENTIALS */}
      <section
        id="plan-visit"
        className="py-24 sm:py-32 bg-[#090909] border-t border-white/[0.06]"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="max-w-2xl mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#C6A66B] mb-3">
              <Compass className="w-3.5 h-3.5" />
              <span>Plan Your Visit</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight heading-ivory-gold leading-[1.08]">
              Travel Essentials &amp; Guidelines
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/65 leading-relaxed">
              Practical logistics, satvik dining, parking zones, and temple etiquette for a peaceful pilgrimage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TRAVEL_ESSENTIALS.map((item, idx) => (
              <div
                key={item.title}
                data-reveal
                data-delay={String(idx * 0.08)}
                className="rounded-2xl bg-[#15120F]/90 border border-white/[0.08] p-6 sm:p-7 space-y-3"
              >
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#B87535]">
                  {item.category}
                </span>
                <h3 className="font-serif text-2xl font-medium text-[#F5F0E7]">
                  {item.title}
                </h3>
                <p className="text-sm text-white/70">{item.summary}</p>
                <ul className="space-y-2 pt-2 border-t border-white/[0.06] text-xs sm:text-sm text-white/60">
                  {item.details.map((d) => (
                    <li key={d} className="flex items-start gap-2.5">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#C6A66B] shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
