"use client";

import { Star } from "lucide-react";
import { CLINIC_INFO, PATIENT_REVIEWS } from "@/data/studioData";

export default function ReviewsSection() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="w-full bg-sand/40 border-b border-hairline scroll-mt-[72px]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-sage mb-4">
              Patient Voices
            </p>
            <h2
              id="reviews-heading"
              className="font-serif text-[40px] sm:text-[52px] leading-[1.06] tracking-[-0.015em] text-charcoal"
            >
              Trusted across Austin
            </h2>
          </div>

          <div className="inline-flex items-center gap-3 px-4 py-3 border border-hairline bg-alabaster self-start md:self-auto">
            <div className="flex items-center gap-0.5" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} className="w-3.5 h-3.5 fill-sage text-sage" />
              ))}
            </div>
            <span className="text-[12px] font-medium text-charcoal">
              {CLINIC_INFO.ratingLabel}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-hairline bg-alabaster">
          {PATIENT_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="border-r border-b border-hairline p-6 sm:p-10 flex flex-col justify-between gap-8 transition-colors duration-300 hover:bg-sand/30"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-4 mb-6">
                  <div
                    className="flex items-center gap-0.5 shrink-0"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-3.5 h-3.5 fill-sage text-sage"
                      />
                    ))}
                  </div>
                  <span className="shrink-0 whitespace-nowrap text-[9.5px] sm:text-[10px] uppercase tracking-[0.11em] sm:tracking-[0.16em] text-sage font-medium border border-hairline bg-sand px-2 sm:px-2.5 py-1">
                    {review.treatment}
                  </span>
                </div>

                <p className="font-serif text-[20px] sm:text-[23px] leading-[1.44] text-charcoal">
                  “{review.quote}”
                </p>
              </div>

              <div className="pt-5 border-t border-hairline flex items-center justify-between gap-4 text-[12px]">
                <div>
                  <p className="font-medium text-charcoal">{review.name}</p>
                  <p className="text-muted mt-0.5">{review.neighborhood}</p>
                </div>
                <span className="text-[11px] uppercase tracking-[0.12em] text-muted">
                  {review.date}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
