"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SmileGallery from "@/components/SmileGallery";
import ServicesAccordion from "@/components/ServicesAccordion";
import AboutStudio from "@/components/AboutStudio";
import ReviewsSection from "@/components/ReviewsSection";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";
import { BookingSelection } from "@/data/studioData";

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selection, setSelection] = useState<BookingSelection>({});

  const openBooking = (next?: BookingSelection) => {
    setSelection(next ?? {});
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-alabaster text-charcoal flex flex-col">
      <Navbar onOpenBooking={() => openBooking()} />

      <main className="flex-1">
        <Hero onOpenBooking={() => openBooking()} />
        <SmileGallery onOpenBooking={openBooking} />
        <ServicesAccordion onOpenBooking={openBooking} />
        <AboutStudio onOpenBooking={openBooking} />
        <ReviewsSection />
      </main>

      <Footer onOpenBooking={() => openBooking()} />

      <BookingModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialServiceId={selection.serviceId}
        initialDoctorId={selection.doctorId}
      />
    </div>
  );
}
