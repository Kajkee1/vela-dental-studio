"use client";

import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { CLINIC_INFO } from "@/data/studioData";

interface FooterProps {
  onOpenBooking: () => void;
}

export default function Footer({ onOpenBooking }: FooterProps) {
  return (
    <footer className="w-full bg-sand text-charcoal">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 sm:pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 border-t border-b border-hairline">
          <div className="lg:col-span-3 py-8 lg:pr-8 border-b lg:border-b-0 lg:border-r border-hairline flex flex-col justify-between gap-6">
            <div>
              <p className="font-serif text-[30px] tracking-[0.16em] leading-none text-charcoal">
                {CLINIC_INFO.shortName}
              </p>
              <p className="mt-4 text-[14px] leading-[1.7] text-muted max-w-[34ch]">
                A boutique cosmetic dental sanctuary crafting conservative,
                natural-looking smiles in South Austin.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenBooking}
              className="group self-start inline-flex items-center gap-2 bg-charcoal text-alabaster hover:bg-sage active:scale-[0.99] transition-all duration-200 px-5 py-3 text-[11px] font-medium uppercase tracking-[0.16em]"
            >
              Book Consultation
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          <div className="lg:col-span-3 py-8 md:pl-8 lg:px-8 border-b lg:border-b-0 lg:border-r border-hairline">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-sage font-medium mb-4">
              <MapPin className="w-3.5 h-3.5" />
              <span>Studio Address</span>
            </div>
            <address className="not-italic text-[14px] leading-[1.7] text-charcoal">
              {CLINIC_INFO.name}
              <br />
              {CLINIC_INFO.street}
              <br />
              {CLINIC_INFO.cityStateZip}
            </address>
            <p className="mt-3 text-[12px] text-muted">
              Complimentary valet parking behind South Congress Court.
            </p>
          </div>

          <div className="lg:col-span-3 py-8 lg:px-8 border-b md:border-b-0 lg:border-r border-hairline">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-sage font-medium mb-4">
              <Clock className="w-3.5 h-3.5" />
              <span>Clinic Hours</span>
            </div>
            <ul className="space-y-2.5 text-[14px]">
              {CLINIC_INFO.hours.map((row) => (
                <li
                  key={row.days}
                  className="flex items-baseline justify-between gap-4"
                >
                  <span className="text-muted">{row.days}</span>
                  <span className="text-charcoal font-medium text-right">
                    {row.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 py-8 md:pl-8 lg:pl-8">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-sage font-medium mb-4">
              <Phone className="w-3.5 h-3.5" />
              <span>Concierge</span>
            </div>
            <div className="space-y-3 text-[14px]">
              <a
                href={CLINIC_INFO.phoneHref}
                className="block text-charcoal font-medium hover:text-sage transition-colors"
              >
                {CLINIC_INFO.phone}
              </a>
              <a
                href={`mailto:${CLINIC_INFO.email}`}
                className="inline-flex items-center gap-1.5 text-[13px] text-muted hover:text-charcoal transition-colors whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span>{CLINIC_INFO.email}</span>
              </a>
            </div>

            <nav
              aria-label="Footer navigation"
              className="mt-6 pt-5 border-t border-hairline grid grid-cols-2 gap-y-2 text-[12px] uppercase tracking-[0.14em] text-muted"
            >
              <a href="#gallery" className="hover:text-charcoal transition-colors">
                Gallery
              </a>
              <a href="#services" className="hover:text-charcoal transition-colors">
                Services
              </a>
              <a href="#about" className="hover:text-charcoal transition-colors">
                About
              </a>
              <a href="#reviews" className="hover:text-charcoal transition-colors">
                Reviews
              </a>
            </nav>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <p className="font-serif text-[24px] sm:text-[48px] lg:text-[68px] leading-none tracking-[0.04em] text-charcoal/12 select-none whitespace-nowrap">
            VELA DENTAL STUDIO
          </p>
          <p className="text-[11px] uppercase tracking-[0.14em] text-muted shrink-0">
            © 2026 {CLINIC_INFO.name} · Austin, Texas
          </p>
        </div>
      </div>
    </footer>
  );
}
