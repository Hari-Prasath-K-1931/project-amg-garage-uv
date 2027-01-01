"use client";

import React, { useRef, useState } from "react";
import { useScroll } from "framer-motion";
import { BIKES } from "@/data/carData";
import Navbar from "@/components/Navbar";
import R15ScrollCanvas from "@/components/R15ScrollCanvas";
import R15Experience from "@/components/R15Experience";
import SpecsGrid from "@/components/SpecsGrid";
import ServiceChecklist from "@/components/ServiceChecklist";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";

export default function Home() {
  const containerRef = useRef<HTMLElement | null>(null);

  // Active Bike Selection (Default: Yamaha R15 V4)
  const [selectedBikeId, setSelectedBikeId] = useState<string>("r15");

  // Booking Modal State
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
  const [bookingServiceName, setBookingServiceName] = useState<string>(
    "Complete 9-Point Full Bike Service"
  );

  // Master Scroll Architecture: Attached strictly to the 500vh container for snappy, silky scrubbing
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const currentBike =
    BIKES.find((b) => b.id === selectedBikeId) || BIKES[0];

  const handleOpenBooking = (serviceName?: string) => {
    if (serviceName) {
      setBookingServiceName(serviceName);
    }
    setIsBookingOpen(true);
  };

  return (
    <main className="bg-[#060909] text-white selection:bg-[#14A89C] selection:text-[#060909] min-h-screen relative">
      {/* Fixed Navigation Bar with Active Bike Selector Capsule */}
      <Navbar
        selectedBikeId={selectedBikeId}
        onSelectBike={setSelectedBikeId}
        onOpenBooking={() => handleOpenBooking()}
      />

      {/* =========================================================================
          MASTER SCROLL SEQUENCE (Locked for 450vh — smooth sticky canvas)
         ========================================================================= */}
      <section
        ref={containerRef}
        className="h-[450vh] relative bg-[#000000] w-full"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#000000]">
          {/* Layer 0: High-DPI HD WebP Sequence Canvas with ImageBitmap & Lerp */}
          <div className="absolute inset-0 z-0">
            <R15ScrollCanvas
              key={currentBike.id}
              scrollYProgress={scrollYProgress}
              totalFrames={currentBike.totalFrames}
              imageFolderPath={currentBike.sequenceFolder}
              framePrefix={currentBike.framePrefix}
              frameExtension={currentBike.frameExtension}
            />
          </div>

          {/* Layer 10: AMG HUD Text Overlay (Scroll Synchronized) */}
          <div className="absolute inset-0 z-10 pointer-events-none">
            <R15Experience
              scrollYProgress={scrollYProgress}
              bike={currentBike}
              onOpenBooking={() => handleOpenBooking()}
            />
          </div>
        </div>
      </section>

      {/* =========================================================================
          REST OF SITE (Scrolls naturally after the sequence finishes)
         ========================================================================= */}
      <div className="relative z-20 bg-[#060909] shadow-[0_-24px_60px_rgba(0,0,0,0.95)]">
        {/* Workshop Diagnostic & Service Benchmark Matrix */}
        <SpecsGrid
          bike={currentBike}
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* Full 9-Point Service Breakdown (Interactive AMG Protocol) */}
        <ServiceChecklist
          onOpenBooking={(service) => handleOpenBooking(service)}
        />

        {/* Workshop Features: Dyno Tuning, OEM Parts, Ultrasonic Wash */}
        <Features />

        {/* Global Garage Footer with Address, GMap, Phone, Instagram & Fast Booking */}
        <Footer onOpenBooking={() => handleOpenBooking()} />
      </div>

      {/* Interactive Appointment Booking Modal with Custom Service & Voice AI Assistant */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        defaultBikeId={currentBike.id}
        defaultServiceName={bookingServiceName}
      />
    </main>
  );
}
