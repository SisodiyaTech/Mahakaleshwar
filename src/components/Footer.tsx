import React from "react";
import { ExternalLink } from "lucide-react";
import { OFFICIAL_PORTALS } from "@/data/ujjainData";

export default function Footer() {
  return (
    <footer className="bg-[#090909] border-t border-white/[0.08] py-14">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="space-y-2 max-w-xl">
          <div className="font-serif text-xl font-semibold tracking-[0.22em] text-[#F5F0E7]">
            MAHAKAL
          </div>
          <p className="text-xs text-white/55 leading-relaxed">
            An independent cultural and architectural scrollytelling showcase celebrating Shri Mahakaleshwar Jyotirlinga and the heritage of Ujjain, Madhya Pradesh. Not an official temple website.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-white/70">
          <a
            href={OFFICIAL_PORTALS.templeCommittee}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#C6A66B] transition-colors"
          >
            <span>Official Temple Portal</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={OFFICIAL_PORTALS.mpTourismUjjain}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#C6A66B] transition-colors"
          >
            <span>MP Tourism Ujjain</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
