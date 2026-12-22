"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { BookingSelection, DENTAL_SERVICES } from "@/data/studioData";

interface ServicesAccordionProps {
  onOpenBooking: (selection?: BookingSelection) => void;
}

export default function ServicesAccordion({
  onOpenBooking,
}: ServicesAccordionProps) {
  const [openId, setOpenId] = useState<string>(DENTAL_SERVICES[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? "" : id));
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="w-full bg-sand/45 border-b border-hairline scroll-mt-[72px]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-[104px]">
            <p className="text-[11px] uppercase tracking-[0.2em] text-sage mb-4">
              Treatment Menu
            </p>
            <h2
              id="services-heading"
              className="font-serif text-[40px] sm:text-[50px] leading-[1.06] tracking-[-0.015em] text-charcoal"
            >
              Transparent fees. Unhurried visits.
            </h2>
            <p className="mt-6 text-[15px] leading-[1.7] text-muted">
              Every treatment plan is presented in plain language alongside an
              itemized written estimate before you commit to a chair. Zero
              membership upsells, zero rushed assemblies.
            </p>
            <div className="mt-8 pt-6 border-t border-hairline text-[12px] text-muted space-y-2">
              <p>
                <span className="text-charcoal font-medium">
                  Diagnostic Fee:
                </span>{" "}
                $195 comprehensive cosmetic consult, credited toward treatment.
              </p>
              <p>
                <span className="text-charcoal font-medium">Financing:</span>{" "}
                0% flexible staging available up to 18 months.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 border-t border-hairline">
            {DENTAL_SERVICES.map((service) => {
              const isOpen = openId === service.id;
              return (
                <div key={service.id} className="border-b border-hairline">
                  <button
                    type="button"
                    onClick={() => toggleItem(service.id)}
                    aria-expanded={isOpen}
                    aria-controls={`panel-${service.id}`}
                    className="w-full py-7 sm:py-8 px-3 sm:px-4 -mx-3 sm:-mx-4 text-left flex items-start justify-between gap-4 sm:gap-8 group hover:bg-alabaster/65 transition-colors duration-200"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6 min-w-0 flex-1">
                      <span className="text-[11px] font-medium tracking-[0.16em] text-sage shrink-0">
                        {service.index}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-serif text-[27px] sm:text-[34px] leading-[1.1] text-charcoal group-hover:text-sage transition-colors duration-200">
                          {service.title}
                        </h3>
                        <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-muted">
                          <span className="font-medium text-charcoal">
                            {service.startingPrice}
                          </span>
                          <span className="text-hairline" aria-hidden="true">
                            |
                          </span>
                          <span>{service.duration}</span>
                        </div>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`mt-1 w-9 h-9 border flex items-center justify-center shrink-0 transition-all duration-200 ${
                        isOpen
                          ? "bg-sage border-sage text-alabaster"
                          : "border-hairline text-charcoal group-hover:border-charcoal group-hover:bg-charcoal group-hover:text-alabaster"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`panel-${service.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-8 pl-0 sm:pl-[46px] pr-2 sm:pr-12 space-y-6">
                          <p className="text-[15px] leading-[1.7] text-charcoal">
                            {service.summary}
                          </p>
                          <p className="text-[14px] leading-[1.7] text-muted">
                            {service.details}
                          </p>

                          <div className="bg-alabaster border border-hairline p-5 sm:p-6">
                            <p className="text-[10px] uppercase tracking-[0.18em] text-sage font-medium mb-3.5">
                              What Is Included
                            </p>
                            <ul className="space-y-2.5">
                              {service.protocol.map((step) => (
                                <li
                                  key={step}
                                  className="text-[13px] text-charcoal flex items-start gap-2.5 leading-relaxed"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="w-1.5 h-1.5 rounded-full bg-sage mt-2 shrink-0"
                                  />
                                  <span>{step}</span>
                                </li>
                              ))}
                            </ul>
                            <p className="mt-4 pt-4 border-t border-hairline text-[12px] text-muted">
                              <span className="text-charcoal font-medium">
                                Ideal for:{" "}
                              </span>
                              {service.idealFor}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              onOpenBooking({ serviceId: service.id })
                            }
                            className="group/cta inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-charcoal hover:text-sage border-b border-charcoal hover:border-sage pb-1 transition-colors duration-200"
                          >
                            Reserve This Treatment
                            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/cta:translate-x-1" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
