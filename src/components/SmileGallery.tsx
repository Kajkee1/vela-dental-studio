"use client";

import { useCallback, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Clock, MoveHorizontal, Sparkles, User } from "lucide-react";
import { BookingSelection, SMILE_CASES, SmileCase } from "@/data/studioData";

interface SmileGalleryProps {
  onOpenBooking: (selection?: BookingSelection) => void;
}

export default function SmileGallery({ onOpenBooking }: SmileGalleryProps) {
  const [activeId, setActiveId] = useState<SmileCase["id"]>("veneers");
  const [sliderPos, setSliderPos] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const activeCase =
    SMILE_CASES.find((item) => item.id === activeId) ?? SMILE_CASES[0];

  const updatePosition = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(2, Math.min(98, rawPct));
    setSliderPos(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 0) return;
    setIsDragging(true);
    updatePosition(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 0) return;
    updatePosition(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSliderPos((prev) => Math.max(2, prev - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setSliderPos((prev) => Math.min(98, prev + 5));
    }
  };

  const handleSelectTab = (id: SmileCase["id"]) => {
    setActiveId(id);
    setSliderPos(50);
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="w-full bg-alabaster border-b border-hairline scroll-mt-[72px]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.2em] text-sage mb-4">
              Selected Clinical Studies
            </p>
            <h2
              id="gallery-heading"
              className="font-serif text-[40px] sm:text-[52px] leading-[1.05] tracking-[-0.015em] text-charcoal"
            >
              The Smile Gallery
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.68] text-muted">
              Drag the divider across each portrait to compare pre-treatment
              enamel tone and proportion with the completed studio finish.
              Photographed in balanced daylight with zero retouching filters.
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Treatment gallery categories"
          className="grid grid-cols-1 sm:grid-cols-3 border border-hairline bg-sand/50 mb-8"
        >
          {SMILE_CASES.map((item, idx) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleSelectTab(item.id)}
                className={`relative px-5 py-4 sm:py-5 text-left transition-colors duration-300 flex items-center justify-between gap-3 ${
                  idx > 0 ? "border-t sm:border-t-0 sm:border-l border-hairline" : ""
                } ${
                  isActive
                    ? "bg-sage text-alabaster"
                    : "bg-transparent text-charcoal hover:bg-sand"
                }`}
              >
                <div>
                  <span
                    className={`block text-[10px] uppercase tracking-[0.18em] mb-1 ${
                      isActive ? "text-alabaster/80" : "text-muted"
                    }`}
                  >
                    Case 0{idx + 1}
                  </span>
                  <span className="font-serif text-[23px] leading-none">
                    {item.label}
                  </span>
                </div>
                <span
                  className={`text-[11px] uppercase tracking-[0.14em] shrink-0 ${
                    isActive ? "text-alabaster/90" : "text-muted"
                  }`}
                >
                  {item.treatmentTime.split("·")[0].trim()}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 border border-hairline bg-sand">
          <div className="lg:col-span-7 p-3 sm:p-4 border-b lg:border-b-0 lg:border-r border-hairline bg-alabaster">
            <div
              ref={containerRef}
              role="slider"
              tabIndex={0}
              aria-label={`Before and after comparison for ${activeCase.label}`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(sliderPos)}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onKeyDown={handleKeyDown}
              className="relative aspect-[4/3] w-full overflow-hidden select-none touch-pan-y cursor-ew-resize bg-sand"
            >
              <img
                src={activeCase.afterImageUrl}
                alt={`${activeCase.imageAlt} — after`}
                loading="eager"
                draggable={false}
                className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
              />

              <div
                aria-hidden="true"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                <img
                  src={activeCase.beforeImageUrl}
                  alt={`${activeCase.imageAlt} — before`}
                  loading="eager"
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
                />
              </div>

              <span className="absolute top-3 left-3 sm:top-3.5 sm:left-3.5 px-2.5 sm:px-3 py-1 sm:py-1.5 bg-charcoal/80 backdrop-blur-sm text-alabaster text-[10px] uppercase tracking-[0.15em] pointer-events-none">
                Before
                <span className="hidden sm:inline"> · Pre-Treatment</span>
              </span>

              <span className="absolute top-3 right-3 sm:top-3.5 sm:right-3.5 px-2.5 sm:px-3 py-1 sm:py-1.5 bg-sage/90 backdrop-blur-sm text-alabaster text-[10px] uppercase tracking-[0.15em] pointer-events-none">
                After
                <span className="hidden sm:inline"> · Completed Case</span>
              </span>

              <div
                aria-hidden="true"
                style={{ left: `${sliderPos}%` }}
                className="absolute top-0 bottom-0 w-14 -translate-x-1/2 touch-none cursor-ew-resize flex items-center justify-center"
              >
                <div className="absolute top-0 bottom-0 w-[2px] bg-alabaster/95 pointer-events-none" />
                <div
                  className={`relative z-10 w-12 h-12 sm:w-11 sm:h-11 rounded-full bg-alabaster border text-charcoal flex items-center justify-center shadow-[0_4px_16px_rgba(24,24,23,0.16)] transition-all duration-150 ${
                    isDragging
                      ? "scale-105 border-sage ring-4 ring-alabaster/45"
                      : "border-charcoal/25 hover:scale-105 hover:border-charcoal"
                  }`}
                >
                  <MoveHorizontal className="w-4 h-4 sm:w-4 sm:h-4" />
                </div>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-muted px-1">
              <span>Slide to compare · {Math.round(sliderPos)}% before view</span>
              <span>{activeCase.shadeShift}</span>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-9 lg:p-11 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCase.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col h-full justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 border-b border-hairline pb-4 mb-6">
                    <span className="text-[11px] uppercase tracking-[0.18em] text-sage font-medium">
                      Case Dossier · {activeCase.label}
                    </span>
                    <span className="text-[11px] text-muted shrink-0 whitespace-nowrap">
                      {activeCase.patientFirstName}
                    </span>
                  </div>

                  <h3 className="font-serif text-[34px] leading-[1.08] text-charcoal mb-6">
                    {activeCase.clinicalSpec}
                  </h3>

                  <div className="space-y-3.5 border-y border-hairline py-5 mb-6">
                    <div className="flex items-start gap-3">
                      <Clock className="w-4 h-4 text-sage mt-0.5 shrink-0" />
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                          Treatment Time
                        </p>
                        <p className="text-[14px] text-charcoal font-medium mt-0.5">
                          {activeCase.treatmentTime}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <User className="w-4 h-4 text-sage mt-0.5 shrink-0" />
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                          Attending Specialist
                        </p>
                        <p className="text-[14px] text-charcoal font-medium mt-0.5">
                          {activeCase.doctorName}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Sparkles className="w-4 h-4 text-sage mt-0.5 shrink-0" />
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                          Studio Outcome
                        </p>
                        <p className="text-[14px] text-charcoal font-medium mt-0.5">
                          {activeCase.shadeShift} · {activeCase.neighborhood}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="text-[15px] leading-[1.7] text-muted">
                    {activeCase.notes}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-hairline">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenBooking({
                        serviceId: activeCase.serviceId,
                        doctorId: activeCase.doctorId,
                      })
                    }
                    className="group w-full inline-flex items-center justify-center gap-2 bg-charcoal text-alabaster hover:bg-sage active:scale-[0.99] transition-all duration-200 px-6 py-4 text-[11px] font-medium uppercase tracking-[0.16em]"
                  >
                    Consult for {activeCase.label}
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                  <p className="mt-3 text-[11px] text-muted text-center">
                    Illustrative studio photography · Individual results vary by enamel anatomy.
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
