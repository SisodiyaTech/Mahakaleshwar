"use client";

import React from "react";
import { motion } from "framer-motion";
import { Clock, ExternalLink, ShieldCheck, Sparkles } from "lucide-react";
import { BHASMA_AARTI_INFO, OFFICIAL_PORTALS } from "@/data/ujjainData";

export default function BhasmaAartiSection() {
  return (
    <>
      {/* BHASMA AARTI VERIFIED GUIDE */}
      <section
        id="bhasma-aarti"
        className="relative py-24 sm:py-32 bg-[#090909] border-t border-white/[0.06]"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Editorial Intro */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-5 space-y-5"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#C6A66B]">
                Sacred Ritual &amp; Guidelines
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight heading-ivory-gold leading-[1.08]">
                The Bhasma Aarti Experience
              </h2>
              <p className="text-sm sm:text-base text-white/65 leading-relaxed">
                Performed before dawn every day, Bhasma Aarti is the most revered ritual at Shri Mahakaleshwar Jyotirlinga. Prepare thoughtfully with verified guidelines and official registration links.
              </p>

              {/* Timing Highlight Card */}
              <div className="rounded-2xl bg-[#15120F] border border-[#C6A66B]/25 p-5 space-y-3">
                <div className="flex items-center gap-2.5 text-[#C6A66B] text-xs font-semibold uppercase tracking-wider">
                  <Clock className="w-4 h-4" />
                  <span>Daily Ritual Window</span>
                </div>
                <p className="text-base font-semibold text-[#F5F0E7]">
                  {BHASMA_AARTI_INFO.ritualWindow}
                </p>
                <p className="text-xs text-white/55">
                  {BHASMA_AARTI_INFO.reportingWindow}
                </p>
              </div>

              <div className="pt-2">
                <a
                  href={OFFICIAL_PORTALS.templeCommittee}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-xs font-semibold tracking-wide text-[#090909] bg-gradient-to-r from-[#C6A66B] to-[#B87535] hover:brightness-110 transition-all"
                >
                  <span>Official SMTMC Booking Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <p className="mt-3 text-[11px] text-white/45 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C6A66B]" />
                  <span>
                    Independent showcase only — permissions are issued solely via the official temple portal.
                  </span>
                </p>
              </div>
            </motion.div>

            {/* Right Key Facts Cards */}
            <div className="lg:col-span-7 space-y-4">
              {BHASMA_AARTI_INFO.keyFacts.map((fact, idx) => (
                <motion.div
                  key={fact.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="rounded-2xl bg-[#15120F]/90 border border-white/[0.08] hover:border-[#C6A66B]/35 p-6 sm:p-7 transition-colors"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-mono text-[#C6A66B]">
                      0{idx + 1}
                    </span>
                    <h3 className="font-serif text-2xl font-medium text-[#F5F0E7]">
                      {fact.label}
                    </h3>
                  </div>
                  <p className="text-sm text-white/65 leading-relaxed">
                    {fact.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MAHAKAL LOK CORRIDOR SHOWCASE */}
      <section
        id="mahakal-lok"
        className="relative py-24 sm:py-32 bg-gradient-to-b from-[#090909] via-[#15120F]/70 to-[#090909] border-t border-white/[0.06]"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl mb-14"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#C6A66B] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Sacred Architecture</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight heading-ivory-gold leading-[1.06]">
              Mahakal Lok Corridor
            </h2>
            <p className="mt-4 text-sm sm:text-base text-white/65 leading-relaxed">
              Stretching over 900 meters beside the Rudra Sagar Lake, Mahakal Lok blends monumental sandstone craftsmanship, 108 sculpted pillars, and serene evening illumination recounting stories from the Shiva Purana.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Nandi Dwar & Pinaki Dwar",
                desc: "Grand ceremonial gateways welcoming pilgrims into the expansive sandstone corridor.",
                img: "/frames/ezgif-frame-070.jpg",
              },
              {
                title: "108 Stambhas & Murals",
                desc: "Intricately carved pillars and sacred sculptures illuminated in warm golden light after dusk.",
                img: "/frames/ezgif-frame-120.jpg",
              },
              {
                title: "Rudra Sagar Promenade",
                desc: "Tranquil waterside walkways framing the temple shikhara and lotus-pond pavilions.",
                img: "/frames/ezgif-frame-175.jpg",
              },
            ].map((item, idx) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group rounded-2xl overflow-hidden bg-[#15120F] border border-white/[0.08] gold-border-glow"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#090909]">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-2xl font-medium text-[#F5F0E7]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/60 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
