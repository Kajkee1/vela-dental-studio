"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { CLINIC_INFO } from "@/data/studioData";

interface NavbarProps {
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { label: "Gallery", href: "#gallery" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
];

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleBookClick = () => {
    setMobileOpen(false);
    onOpenBooking();
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-alabaster/95 backdrop-blur-md border-b border-hairline">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between gap-4">
        <a
          href="#"
          className="flex items-baseline gap-2.5 group shrink-0"
          aria-label="Vela Dental Studio home"
        >
          <span className="font-serif text-[26px] tracking-[0.18em] leading-none text-charcoal group-hover:text-sage transition-colors">
            {CLINIC_INFO.shortName}
          </span>
          <span className="hidden sm:inline text-[10px] uppercase tracking-[0.22em] text-muted border-l border-hairline pl-2.5">
            Austin
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 lg:gap-11"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[12px] uppercase tracking-[0.16em] text-muted hover:text-charcoal transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-sage hover:after:w-full after:transition-all after:duration-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={handleBookClick}
            className="inline-flex sm:hidden items-center justify-center bg-charcoal text-alabaster hover:bg-sage active:scale-[0.98] transition-all duration-200 px-3.5 h-10 text-[10px] font-medium uppercase tracking-[0.16em]"
          >
            Book
          </button>

          <button
            type="button"
            onClick={handleBookClick}
            className="hidden sm:inline-flex items-center justify-center bg-charcoal text-alabaster hover:bg-sage active:scale-[0.99] transition-all duration-200 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] border border-charcoal hover:border-sage"
          >
            Book Consultation
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-hairline bg-sand/60 text-charcoal hover:border-sage active:scale-[0.98] transition-all duration-200"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden border-t border-b border-hairline bg-sand"
          >
            <nav
              aria-label="Mobile navigation"
              className="px-5 pt-5 pb-7 flex flex-col gap-1"
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className="py-3 text-[13px] uppercase tracking-[0.16em] text-charcoal border-b border-hairline hover:text-sage transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={handleBookClick}
                className="mt-5 w-full bg-charcoal text-alabaster hover:bg-sage transition-colors py-3.5 text-[11px] font-medium uppercase tracking-[0.16em]"
              >
                Book Consultation
              </button>
              <div className="mt-4 text-[11px] leading-relaxed text-muted tracking-wide space-y-0.5">
                <p>{CLINIC_INFO.fullAddress}</p>
                <p>{CLINIC_INFO.phone}</p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
