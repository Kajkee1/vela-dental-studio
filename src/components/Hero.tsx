"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";
import { CLINIC_INFO, HERO_MEDIA } from "@/data/studioData";

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section
      aria-label="Introduction"
      className="w-full bg-alabaster border-b border-hairline overflow-x-clip"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            <div className="inline-flex flex-wrap items-center gap-3 px-3.5 py-2 border border-hairline bg-sand/80 mb-8">
              <div className="flex items-center gap-1 text-sage" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="w-3.5 h-3.5 fill-sage text-sage" />
                ))}
              </div>
              <span className="text-[12px] text-charcoal font-medium tracking-wide">
                {CLINIC_INFO.ratingLabel}
              </span>
              <span className="hidden sm:inline text-hairline">|</span>
              <span className="hidden sm:inline text-[11px] uppercase tracking-[0.16em] text-muted">
                South Congress
              </span>
            </div>

            <h1 className="font-serif text-[42px] sm:text-[60px] lg:text-[72px] leading-[1.04] tracking-[-0.02em] text-charcoal max-w-[14ch]">
              Quiet artistry for smiles that feel{" "}
              <em className="italic text-sage">entirely your own.</em>
            </h1>

            <p className="mt-6 sm:mt-7 text-[15px] sm:text-[17px] leading-[1.7] text-muted max-w-[52ch]">
              Vela Dental Studio is a boutique cosmetic practice on South
              Congress Avenue dedicated to minimal-prep porcelain veneers,
              facial-driven Invisalign, and unhurried one-patient-at-a-time care
              in sunlit Austin suites.
            </p>

            <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
              <button
                type="button"
                onClick={onOpenBooking}
                className="group inline-flex items-center justify-center gap-2 bg-charcoal text-alabaster hover:bg-sage active:scale-[0.99] border border-charcoal hover:border-sage transition-all duration-200 px-7 py-4 text-[12px] font-medium uppercase tracking-[0.16em]"
              >
                Book Consultation
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <a
                href="#gallery"
                className="inline-flex items-center justify-center border border-hairline hover:border-charcoal bg-transparent hover:bg-sand/70 active:scale-[0.99] text-charcoal transition-all duration-200 px-7 py-4 text-[12px] font-medium uppercase tracking-[0.16em]"
              >
                View Smile Gallery
              </a>
            </div>

            <div className="mt-11 sm:mt-12 pt-7 border-t border-hairline w-full grid grid-cols-3 gap-3 sm:gap-8 max-w-[560px]">
              <div>
                <p className="font-serif text-[26px] sm:text-3xl text-charcoal leading-none">
                  0.3mm
                </p>
                <p className="mt-2 text-[10px] sm:text-[11px] leading-[1.4] uppercase tracking-[0.11em] sm:tracking-[0.14em] text-muted">
                  Minimal-Prep Ceramics
                </p>
              </div>
              <div className="border-l border-hairline pl-3 sm:pl-6">
                <p className="font-serif text-[26px] sm:text-3xl text-charcoal leading-none">
                  1 : 1
                </p>
                <p className="mt-2 text-[10px] sm:text-[11px] leading-[1.4] uppercase tracking-[0.11em] sm:tracking-[0.14em] text-muted">
                  Unhurried Private Suites
                </p>
              </div>
              <div className="border-l border-hairline pl-3 sm:pl-6">
                <p className="font-serif text-[26px] sm:text-3xl text-charcoal leading-none">
                  14 yrs
                </p>
                <p className="mt-2 text-[10px] sm:text-[11px] leading-[1.4] uppercase tracking-[0.11em] sm:tracking-[0.14em] text-muted">
                  Cosmetic Mastery
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative pb-10 sm:pb-12"
          >
            <div className="border border-hairline bg-sand p-2.5 sm:p-3">
              <div className="pb-2.5 pt-0.5 px-1 flex items-center justify-between gap-3 text-[10px] sm:text-[11px] uppercase tracking-[0.15em] text-muted">
                <span>Suite 02 · SoCo Sanctuary</span>
                <span className="shrink-0">Austin, TX</span>
              </div>
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-hairline/40">
                <img
                  src={HERO_MEDIA.studioUrl}
                  alt={HERO_MEDIA.studioAlt}
                  loading="eager"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            <div className="absolute bottom-0 left-3 sm:-left-6 w-[40%] max-w-[186px] bg-alabaster p-2 border border-hairline shadow-[0_12px_32px_rgba(24,24,23,0.06)]">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-sand">
                <img
                  src={HERO_MEDIA.portraitUrl}
                  alt={HERO_MEDIA.portraitAlt}
                  loading="eager"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <p className="pt-2 text-[10px] uppercase tracking-[0.14em] text-charcoal">
                Natural Light Study
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
