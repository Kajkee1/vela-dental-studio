"use client";

import { ArrowUpRight } from "lucide-react";
import { ABOUT_MEDIA, BookingSelection, SPECIALISTS } from "@/data/studioData";

interface AboutStudioProps {
  onOpenBooking: (selection?: BookingSelection) => void;
}

export default function AboutStudio({ onOpenBooking }: AboutStudioProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="w-full bg-alabaster border-b border-hairline scroll-mt-[72px]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-20">
          <div className="lg:col-span-6 border border-hairline bg-sand p-2.5 sm:p-3">
            <div className="relative aspect-[16/11] w-full overflow-hidden bg-hairline/40">
              <img
                src={ABOUT_MEDIA.studioUrl}
                alt={ABOUT_MEDIA.studioAlt}
                loading="eager"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="pt-3 pb-1 px-1 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-muted">
              <span>Acoustic Limestone & Cedar</span>
              <span>Est. 2019 · Austin</span>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-4">
            <p className="text-[11px] uppercase tracking-[0.2em] text-sage mb-4">
              About The Studio
            </p>
            <h2
              id="about-heading"
              className="font-serif text-[40px] sm:text-[52px] leading-[1.06] tracking-[-0.015em] text-charcoal"
            >
              Designed to feel calm the moment you step off South Congress.
            </h2>
            <p className="mt-6 text-[15px] leading-[1.75] text-muted max-w-[54ch]">
              We replaced fluorescent waiting rooms and crowded schedules with
              three daylight-filled treatment suites, botanical tea service, and
              extended consultation windows. Every restorative decision is
              guided by tooth preservation, honest communication, and timeless
              Austin restraint.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6 pt-7 border-t border-hairline">
              <div>
                <p className="font-serif text-3xl text-charcoal leading-none">
                  90 min
                </p>
                <p className="mt-2 text-[12px] text-muted">
                  Average new patient consultation
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl text-charcoal leading-none">
                  Master Lab
                </p>
                <p className="mt-2 text-[12px] text-muted">
                  Hand-layered feldspathic ceramics
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-14 border-t border-hairline">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-sage mb-3">
                Clinical Leadership
              </p>
              <h3 className="font-serif text-[36px] sm:text-[42px] leading-[1.08] text-charcoal">
                Meet our Austin specialists
              </h3>
            </div>
            <p className="text-[14px] text-muted max-w-[40ch]">
              Both doctors collaborate directly on complex cases so aesthetic
              proportion and functional bite health stay seamlessly aligned.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SPECIALISTS.map((doc) => {
              const lastName = doc.name.split(",")[0].split(" ").slice(-1)[0];
              return (
              <article
                key={doc.id}
                className="group border border-hairline bg-sand flex flex-col justify-between transition-colors duration-300 hover:border-charcoal/30"
              >
                <div className="p-4 sm:p-5 border-b border-hairline bg-alabaster">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand">
                    <img
                      src={doc.imageUrl}
                      alt={doc.imageAlt}
                      loading="eager"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                </div>

                <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-sage font-medium">
                      {doc.credentials}
                    </p>
                    <h4 className="mt-2 font-serif text-[32px] leading-[1.1] text-charcoal">
                      {doc.name}
                    </h4>
                    <p className="mt-1 text-[13px] font-medium text-charcoal/80">
                      {doc.role}
                    </p>
                    <p className="mt-4 text-[14px] leading-[1.7] text-muted">
                      {doc.bio}
                    </p>
                    <blockquote className="mt-5 pl-4 border-l border-sage font-serif italic text-[20px] leading-[1.4] text-charcoal/90">
                      “{doc.quote}”
                    </blockquote>
                  </div>

                  <div className="mt-7 pt-5 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <span className="text-[11px] uppercase tracking-[0.14em] text-muted">
                      {doc.education}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenBooking({ doctorId: doc.id })}
                      className="group/btn inline-flex items-center justify-center gap-1.5 bg-alabaster border border-charcoal hover:bg-charcoal hover:text-alabaster active:scale-[0.99] text-charcoal transition-all duration-200 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] shrink-0"
                    >
                      Book with Dr. {lastName}
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
