"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { BIKES, GARAGE_INFO } from "@/data/carData";
import { Instagram, CalendarCheck, ChevronDown } from "lucide-react";

interface NavbarProps {
  selectedBikeId: string;
  onSelectBike: (bikeId: string) => void;
  onOpenBooking: () => void;
}

export default function Navbar({
  selectedBikeId,
  onSelectBike,
  onOpenBooking,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const currentBike = BIKES.find((b) => b.id === selectedBikeId) || BIKES[0];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-sans ${
        isScrolled
          ? "bg-[#060909]/92 backdrop-blur-md border-b border-[#14A89C]/25 shadow-2xl shadow-black/80 py-2.5"
          : "bg-gradient-to-b from-[#060909]/95 via-[#060909]/55 to-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
        {/* Left: Actual Dark-Mode AMG Logo */}
        <a
          href="#"
          className="flex items-center gap-3 group focus:outline-none flex-shrink-0"
          aria-label="AMG Apex Moto Garage Home"
        >
          <div className="relative h-10 w-24 sm:h-11 sm:w-28 flex-shrink-0 rounded-lg overflow-hidden bg-black/80 border border-[#14A89C]/30 group-hover:border-[#22C9BC] transition-colors">
            <Image
              src="/images/logo/amg-banner-dark.jpg"
              alt="AMG Apex Moto Garage Logo"
              fill
              sizes="120px"
              className="object-contain p-0.5"
              priority
            />
          </div>

          <div className="hidden lg:flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-heading font-black tracking-wider text-sm text-white group-hover:text-[#22C9BC] transition-colors">
                AMG APEX
              </span>
              <span className="text-[9px] tracking-widest px-1.5 py-0.5 rounded bg-[#14A89C]/15 text-[#22C9BC] border border-[#14A89C]/40 font-mono">
                GARAGE
              </span>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#8AA6A4] uppercase">
              Engineered for Excellence
            </span>
          </div>
        </a>

        {/* Top Middle: Active Bike Selector Capsule */}
        <div className="relative">
          <div className="flex items-center bg-[#090D0D]/90 border border-[#14A89C]/45 hover:border-[#22C9BC] rounded-full p-1 shadow-lg shadow-black/60 backdrop-blur-md transition-all">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-heading font-bold text-white tracking-wider hover:text-[#22C9BC] transition-colors focus:outline-none cursor-pointer"
              aria-expanded={isDropdownOpen}
            >
              <span className="relative flex h-2 w-2 flex-shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C9BC] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#14A89C]"></span>
              </span>
              <span className="text-[#8AA6A4] font-mono text-[10px] uppercase hidden md:inline">
                VEHICLE:
              </span>
              <span className="text-[#22C9BC] truncate max-w-[130px] sm:max-w-none">
                {currentBike.name}
              </span>
              <ChevronDown
                size={14}
                className={`text-[#14A89C] transition-transform duration-300 flex-shrink-0 ${
                  isDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>

          {/* Dropdown Menu */}
          {isDropdownOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setIsDropdownOpen(false)}
              />
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 sm:w-80 bg-[#0D1313]/98 border border-[#14A89C]/40 rounded-xl p-2 shadow-2xl shadow-black/90 backdrop-blur-xl z-50">
                <div className="px-3 py-2 border-b border-[#14A89C]/15 flex items-center justify-between text-[11px] font-mono text-[#8AA6A4]">
                  <span>SELECT YOUR BIKE</span>
                  <span className="text-[#22C9BC]">5 MODELS</span>
                </div>
                <div className="flex flex-col gap-1 mt-1 max-h-80 overflow-y-auto">
                  {BIKES.map((bike) => {
                    const isSelected = bike.id === selectedBikeId;
                    return (
                      <button
                        key={bike.id}
                        onClick={() => {
                          onSelectBike(bike.id);
                          setIsDropdownOpen(false);
                        }}
                        className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-all cursor-pointer ${
                          isSelected
                            ? "bg-[#14A89C]/18 border border-[#14A89C]/60 text-white"
                            : "hover:bg-[#14A89C]/8 border border-transparent text-[#C9DCDC] hover:text-white"
                        }`}
                      >
                        <div className="flex flex-col">
                          <span className="font-heading text-xs font-bold tracking-wide">
                            {bike.name}
                          </span>
                          <span className="text-[10px] text-[#8AA6A4] font-mono">
                            {bike.category} • {bike.turnaroundTime}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono font-bold text-[#22C9BC] bg-[#14A89C]/12 px-2 py-0.5 rounded border border-[#14A89C]/30 flex-shrink-0">
                          Ready
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Right: Instagram & Book Service Button */}
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          <a
            href={GARAGE_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 text-xs font-mono text-[#C9DCDC] hover:text-white border border-[#14A89C]/25 hover:border-[#22C9BC]/60 bg-[#090D0D]/70 px-2.5 py-1.5 rounded-lg transition-colors"
            title="Follow @team_amg._ on Instagram"
          >
            <Instagram size={14} className="text-[#14A89C]" />
            <span className="text-[11px]">@{GARAGE_INFO.instagram}</span>
          </a>

          <button
            onClick={onOpenBooking}
            className="px-3.5 sm:px-5 py-2 rounded-full font-heading text-[11px] sm:text-xs font-bold tracking-wider uppercase transition-all duration-300 bg-[#14A89C] hover:bg-[#22C9BC] text-[#060909] hover:shadow-[0_0_22px_rgba(34,201,188,0.5)] active:scale-95 cursor-pointer"
          >
            <span className="flex items-center gap-1.5 sm:gap-2">
              <CalendarCheck size={14} />
              <span>BOOK SERVICE</span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
