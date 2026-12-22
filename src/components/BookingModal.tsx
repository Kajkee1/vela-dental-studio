"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  MapPin,
  X,
} from "lucide-react";
import {
  CLINIC_INFO,
  DENTAL_SERVICES,
  SPECIALISTS,
  TIME_SLOTS,
  getUpcomingClinicDates,
} from "@/data/studioData";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string;
  initialDoctorId?: string;
}

interface PatientForm {
  fullName: string;
  email: string;
  phone: string;
  patientType: "new" | "returning";
  notes: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
}

const STEP_LABELS = ["Treatment & Specialist", "Date & Time", "Patient Details"];

export default function BookingModal({
  isOpen,
  onClose,
  initialServiceId,
  initialDoctorId,
}: BookingModalProps) {
  const clinicDates = useMemo(() => getUpcomingClinicDates(8), []);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    DENTAL_SERVICES[0].id
  );
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>(
    SPECIALISTS[0].id
  );
  const [selectedDateIso, setSelectedDateIso] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [slotError, setSlotError] = useState<string>("");
  const [form, setForm] = useState<PatientForm>({
    fullName: "",
    email: "",
    phone: "",
    patientType: "new",
    notes: "",
  });
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [referenceCode, setReferenceCode] = useState<string>("VELA-2048");

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setSelectedServiceId(initialServiceId || DENTAL_SERVICES[0].id);
      setSelectedDoctorId(initialDoctorId || SPECIALISTS[0].id);
      setSelectedDateIso("");
      setSelectedTime("");
      setSlotError("");
      setFormErrors({});
      setForm({
        fullName: "",
        email: "",
        phone: "",
        patientType: "new",
        notes: "",
      });
    }
  }, [isOpen, initialServiceId, initialDoctorId]);

  useEffect(() => {
    if (!isOpen) return;
    scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [step, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose]);

  const selectedService =
    DENTAL_SERVICES.find((s) => s.id === selectedServiceId) ??
    DENTAL_SERVICES[0];
  const selectedDoctor =
    SPECIALISTS.find((d) => d.id === selectedDoctorId) ?? SPECIALISTS[0];
  const selectedDateObj = clinicDates.find((d) => d.iso === selectedDateIso);

  const handleAdvanceFromStep2 = () => {
    if (!selectedDateIso || !selectedTime) {
      setSlotError("Please select both a preferred date and time slot.");
      return;
    }
    setSlotError("");
    setStep(3);
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: FormErrors = {};
    const trimmedName = form.fullName.trim();
    const trimmedEmail = form.email.trim();
    const digitsOnly = form.phone.replace(/\D/g, "");

    if (trimmedName.length < 2) {
      errors.fullName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = "Please enter a valid email address.";
    }
    if (digitsOnly.length < 10) {
      errors.phone = "Please enter a valid 10-digit phone number.";
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    const code = 2000 + Math.floor((Date.now() % 7999));
    setReferenceCode(`VELA-${code}`);
    setStep(4);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-charcoal/50 backdrop-blur-[2px]"
          />

          <motion.div
            ref={scrollRef}
            initial={{ opacity: 0, y: 16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.99 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl max-h-[92dvh] overflow-y-auto bg-alabaster border border-hairline flex flex-col"
          >
            <div className="sticky top-0 z-10 bg-alabaster border-b border-hairline px-5 sm:px-8 py-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-sage font-medium">
                  {step === 4
                    ? "Appointment Request Confirmed"
                    : `Step ${step} of 3 · ${STEP_LABELS[step - 1]}`}
                </p>
                <h2
                  id="booking-modal-title"
                  className="font-serif text-[28px] sm:text-[32px] leading-[1.1] text-charcoal mt-1"
                >
                  {step === 4
                    ? "We look forward to welcoming you."
                    : "Book a Private Consultation"}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking modal"
                className="w-9 h-9 border border-hairline bg-sand/70 hover:border-charcoal text-charcoal flex items-center justify-center shrink-0 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {step !== 4 && (
              <div className="grid grid-cols-3 border-b border-hairline bg-sand/50">
                {STEP_LABELS.map((label, idx) => {
                  const s = (idx + 1) as 1 | 2 | 3;
                  const active = step === s;
                  const done = step > s;
                  return (
                    <button
                      key={label}
                      type="button"
                      disabled={!done}
                      onClick={() => {
                        if (done) setStep(s);
                      }}
                      className={`px-3 sm:px-5 py-2.5 text-[10px] uppercase tracking-[0.14em] flex items-center gap-2 text-left transition-colors duration-200 ${
                        idx > 0 ? "border-l border-hairline" : ""
                      } ${
                        active
                          ? "bg-sage text-alabaster font-medium cursor-default"
                          : done
                          ? "text-sage font-medium hover:bg-sand cursor-pointer"
                          : "text-muted cursor-default"
                      }`}
                    >
                      <span className="shrink-0">
                        {done ? (
                          <Check className="w-3 h-3" />
                        ) : (
                          `0${s}`
                        )}
                      </span>
                      <span className="truncate hidden sm:inline">{label}</span>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="p-5 sm:p-8 flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                >
              {step === 1 && (
                <div className="space-y-8">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-muted mb-3">
                      1. Select Cosmetic Treatment
                    </p>
                    <div className="space-y-2">
                      {DENTAL_SERVICES.map((service) => {
                        const isSelected = service.id === selectedServiceId;
                        return (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => setSelectedServiceId(service.id)}
                            className={`w-full text-left px-4 py-3.5 border transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                              isSelected
                                ? "border-sage bg-sage/10"
                                : "border-hairline bg-alabaster hover:border-charcoal/50"
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span
                                aria-hidden="true"
                                className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                                  isSelected
                                    ? "border-sage bg-sage text-alabaster"
                                    : "border-charcoal/30"
                                }`}
                              >
                                {isSelected && <Check className="w-2.5 h-2.5" />}
                              </span>
                              <span className="font-serif text-[21px] leading-tight text-charcoal">
                                {service.title}
                              </span>
                            </div>
                            <span className="text-[11px] text-muted pl-7 sm:pl-0 shrink-0">
                              {service.startingPrice} · {service.duration}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-muted mb-3">
                      2. Choose Preferred Specialist
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {SPECIALISTS.map((doc) => {
                        const isSelected = doc.id === selectedDoctorId;
                        return (
                          <button
                            key={doc.id}
                            type="button"
                            onClick={() => setSelectedDoctorId(doc.id)}
                            className={`text-left p-3.5 border transition-colors flex items-center gap-3.5 ${
                              isSelected
                                ? "border-sage bg-sage/10"
                                : "border-hairline bg-alabaster hover:border-charcoal/50"
                            }`}
                          >
                            <img
                              src={doc.imageUrl}
                              alt={doc.imageAlt}
                              loading="eager"
                              className="w-14 h-14 object-cover object-top border border-hairline shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="font-serif text-[20px] leading-tight text-charcoal">
                                {doc.name}
                              </p>
                              <p className="text-[11px] text-muted mt-0.5 line-clamp-2">
                                {doc.specialty}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-hairline flex justify-end">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-charcoal text-alabaster hover:bg-sage transition-colors px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.16em]"
                    >
                      Continue to Date & Time
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-8">
                  <div className="px-4 py-3 border border-hairline bg-sand/70 flex flex-wrap items-center justify-between gap-2 text-[12px]">
                    <span className="text-charcoal font-medium">
                      {selectedService.title}
                    </span>
                    <span className="text-muted">with {selectedDoctor.name}</span>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-muted mb-3">
                      <Calendar className="w-3.5 h-3.5 text-sage" />
                      <span>Select Preferred Date</span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {clinicDates.map((date) => {
                        const isSelected = selectedDateIso === date.iso;
                        return (
                          <button
                            key={date.iso}
                            type="button"
                            onClick={() => {
                              setSelectedDateIso(date.iso);
                              setSlotError("");
                            }}
                            className={`px-3 py-3 border text-center transition-colors ${
                              isSelected
                                ? "border-sage bg-sage text-alabaster"
                                : "border-hairline bg-alabaster text-charcoal hover:border-charcoal/50"
                            }`}
                          >
                            <span
                              className={`block text-[10px] uppercase tracking-[0.14em] ${
                                isSelected ? "text-alabaster/80" : "text-muted"
                              }`}
                            >
                              {date.weekday}
                            </span>
                            <span className="block font-serif text-[20px] leading-tight mt-0.5">
                              {date.monthDay}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-muted mb-3">
                      <Clock className="w-3.5 h-3.5 text-sage" />
                      <span>Select Available Time Slot (CT)</span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {TIME_SLOTS.map((slot) => {
                        const isSelected = selectedTime === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => {
                              setSelectedTime(slot);
                              setSlotError("");
                            }}
                            className={`px-4 py-3 border text-[13px] font-medium transition-colors ${
                              isSelected
                                ? "border-sage bg-sage text-alabaster"
                                : "border-hairline bg-alabaster text-charcoal hover:border-charcoal/50"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {slotError && (
                    <p
                      role="alert"
                      className="text-[13px] text-[#8B3A3A] bg-[#8B3A3A]/8 border border-[#8B3A3A]/30 px-4 py-2.5"
                    >
                      {slotError}
                    </p>
                  )}

                  <div className="pt-4 border-t border-hairline flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center justify-center gap-2 border border-hairline hover:border-charcoal text-charcoal px-5 py-3.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={handleAdvanceFromStep2}
                      className="inline-flex items-center justify-center gap-2 bg-charcoal text-alabaster hover:bg-sage transition-colors px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.16em]"
                    >
                      Continue to Patient Details
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <form onSubmit={handleConfirm} noValidate className="space-y-6">
                  <div className="px-4 py-3 border border-hairline bg-sand/70 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[12px]">
                    <span className="text-charcoal font-medium">
                      {selectedService.title} · {selectedDoctor.name}
                    </span>
                    <span className="text-sage font-medium">
                      {selectedDateObj?.fullLabel} at {selectedTime}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="booking-name"
                        className="block text-[11px] uppercase tracking-[0.16em] text-muted mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, fullName: e.target.value }));
                          if (formErrors.fullName) {
                            setFormErrors((prev) => ({ ...prev, fullName: undefined }));
                          }
                        }}
                        placeholder="e.g., Claire Holloway"
                        className={`w-full px-4 py-3 bg-alabaster border text-[16px] sm:text-[14px] text-charcoal placeholder:text-muted/60 transition-colors ${
                          formErrors.fullName ? "border-[#8B3A3A]" : "border-hairline focus:border-sage"
                        }`}
                      />
                      {formErrors.fullName && (
                        <p role="alert" className="mt-1.5 text-[12px] text-[#8B3A3A]">
                          {formErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-[11px] uppercase tracking-[0.16em] text-muted mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (formErrors.email) {
                            setFormErrors((prev) => ({ ...prev, email: undefined }));
                          }
                        }}
                        placeholder="claire@example.com"
                        className={`w-full px-4 py-3 bg-alabaster border text-[16px] sm:text-[14px] text-charcoal placeholder:text-muted/60 transition-colors ${
                          formErrors.email ? "border-[#8B3A3A]" : "border-hairline focus:border-sage"
                        }`}
                      />
                      {formErrors.email && (
                        <p role="alert" className="mt-1.5 text-[12px] text-[#8B3A3A]">
                          {formErrors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-[11px] uppercase tracking-[0.16em] text-muted mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, phone: e.target.value }));
                          if (formErrors.phone) {
                            setFormErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        placeholder="(512) 555-0148"
                        className={`w-full px-4 py-3 bg-alabaster border text-[16px] sm:text-[14px] text-charcoal placeholder:text-muted/60 transition-colors ${
                          formErrors.phone ? "border-[#8B3A3A]" : "border-hairline focus:border-sage"
                        }`}
                      />
                      {formErrors.phone && (
                        <p role="alert" className="mt-1.5 text-[12px] text-[#8B3A3A]">
                          {formErrors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-muted mb-2">
                      Patient Status
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      {(["new", "returning"] as const).map((status) => {
                        const active = form.patientType === status;
                        return (
                          <button
                            key={status}
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({ ...prev, patientType: status }))
                            }
                            className={`py-2.5 border text-[12px] uppercase tracking-[0.14em] transition-colors ${
                              active
                                ? "border-sage bg-sage text-alabaster"
                                : "border-hairline bg-alabaster text-charcoal hover:border-charcoal/50"
                            }`}
                          >
                            {status === "new" ? "New Patient" : "Returning Patient"}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-[11px] uppercase tracking-[0.16em] text-muted mb-2"
                    >
                      Smile Goals or Notes (Optional)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, notes: e.target.value }))
                      }
                      placeholder="Share upcoming events, sensitivity concerns, or questions for your specialist."
                      className="w-full px-4 py-3 bg-alabaster border border-hairline focus:border-sage text-[16px] sm:text-[14px] text-charcoal placeholder:text-muted/60 resize-none transition-colors"
                    />
                  </div>

                  <div className="pt-4 border-t border-hairline flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center justify-center gap-2 border border-hairline hover:border-charcoal text-charcoal px-5 py-3.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Back
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 bg-sage text-alabaster hover:bg-sageDark transition-colors px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.16em]"
                    >
                      Confirm Consultation Request
                      <Check className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}

              {step === 4 && (
                <div className="space-y-6 py-2">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full bg-sage text-alabaster flex items-center justify-center shrink-0">
                      <Check className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.16em] text-sage font-medium">
                        Reference · {referenceCode}
                      </p>
                      <p className="text-[15px] leading-[1.65] text-charcoal mt-1">
                        Thank you, <span className="font-medium">{form.fullName}</span>. Your private consultation request has been received. Our South Congress concierge will confirm shortly via email and SMS.
                      </p>
                    </div>
                  </div>

                  <div className="border border-hairline bg-sand p-5 sm:p-6 space-y-4">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-sage font-medium border-b border-hairline pb-3">
                      Booking Summary
                    </p>
                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
                      <div>
                        <dt className="text-[10px] uppercase tracking-[0.14em] text-muted">
                          Treatment
                        </dt>
                        <dd className="text-charcoal font-medium mt-0.5">
                          {selectedService.title}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[10px] uppercase tracking-[0.14em] text-muted">
                          Preferred Specialist
                        </dt>
                        <dd className="text-charcoal font-medium mt-0.5">
                          {selectedDoctor.name}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[10px] uppercase tracking-[0.14em] text-muted">
                          Date & Time
                        </dt>
                        <dd className="text-charcoal font-medium mt-0.5">
                          {selectedDateObj?.fullLabel} · {selectedTime}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[10px] uppercase tracking-[0.14em] text-muted">
                          Patient Contact
                        </dt>
                        <dd className="text-charcoal font-medium mt-0.5">
                          {form.email}
                          <br />
                          <span className="text-muted font-normal">{form.phone}</span>
                        </dd>
                      </div>
                    </dl>
                    <div className="pt-4 border-t border-hairline flex items-center gap-2 text-[12px] text-muted">
                      <MapPin className="w-3.5 h-3.5 text-sage shrink-0" />
                      <span>{CLINIC_INFO.fullAddress}</span>
                    </div>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="button"
                      onClick={onClose}
                      className="w-full sm:w-auto bg-charcoal text-alabaster hover:bg-sage active:scale-[0.99] transition-all duration-200 px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.16em]"
                    >
                      Close & Return to Studio
                    </button>
                  </div>
                </div>
              )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
