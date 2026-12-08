"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Clock } from "lucide-react";
import { UJJAIN_DESTINATIONS } from "@/data/ujjainData";

gsap.registerPlugin(ScrollTrigger);

export default function ExploreUjjainSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const delay = Number(el.dataset.delay ?? 0);
        gsap.from(el, {
          opacity: 0,
          y: 24,
          duration: 0.65,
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
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="explore-ujjain"
      className="py-24 sm:py-32 bg-[#090909] border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div
          data-reveal
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#C6A66B]">
              Sacred Destinations
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight heading-ivory-gold mt-2 leading-[1.06]">
              Explore Ujjain
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/65 leading-relaxed">
              Beyond the Jyotirlinga, ancient Avantika is home to timeless river ghats, Shakti Peethas, and seats of Vedic wisdom.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {UJJAIN_DESTINATIONS.map((dest, idx) => (
            <article
              key={dest.id}
              data-reveal
              data-delay={String(idx * 0.08)}
              className={`group rounded-2xl overflow-hidden bg-[#15120F] border border-white/[0.08] gold-border-glow flex flex-col justify-between ${
                idx === 0 ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div>
                <div
                  className={`overflow-hidden bg-[#090909] ${
                    idx === 0 ? "aspect-[16/8]" : "aspect-[16/10]"
                  }`}
                >
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-wider text-[#C6A66B] font-semibold mb-1.5">
                    <span>{dest.subtitle}</span>
                    <span className="inline-flex items-center gap-1 text-white/55">
                      <MapPin className="w-3 h-3 text-[#B87535]" />
                      {dest.distanceFromTemple}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#F5F0E7]">
                    {dest.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-white/65 leading-relaxed">
                    {dest.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-5 pt-3 border-t border-white/[0.06] flex items-center gap-2 text-xs text-white/50">
                <Clock className="w-3.5 h-3.5 text-[#C6A66B]" />
                <span>Best Time: {dest.bestTime}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
