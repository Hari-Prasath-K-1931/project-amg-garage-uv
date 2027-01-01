"use client";

import React from "react";
import Image from "next/image";
import { GARAGE_INFO } from "@/data/carData";
import {
  Instagram,
  Phone,
  MapPin,
  Clock,
  MessageSquare,
  Shield,
  ArrowUp,
  ExternalLink,
} from "lucide-react";

interface FooterProps {
  onOpenBooking: () => void;
}

export default function Footer({ onOpenBooking }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#050808] border-t border-[#14A89C]/30 text-white font-sans overflow-hidden">
      {/* Top logo-teal accent line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#14A89C] via-[#22C9BC] to-transparent opacity-85" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
          {/* Column 1: Brand & Logo */}
          <div className="flex flex-col gap-4">
            <div className="relative h-16 w-44 rounded-xl bg-black border border-[#14A89C]/30 overflow-hidden p-1.5">
              <Image
                src="/images/logo/amg-banner-dark.jpg"
                alt="AMG Apex Moto Garage Logo"
                fill
                sizes="180px"
                className="object-contain p-1"
              />
            </div>

            <p className="text-xs text-[#C9DCDC]/80 font-sans leading-relaxed">
              Premier two-wheeler diagnostic workshop and certified full-service garage in Kurudampalayam, Tamil Nadu. Motorsport-grade care for every rider.
            </p>

            <a
              href={GARAGE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-[#0D1313] border border-[#14A89C]/35 text-xs font-mono text-[#C9DCDC] hover:text-white hover:border-[#22C9BC] hover:shadow-[0_0_16px_rgba(20,168,156,0.28)] transition-all w-fit"
            >
              <Instagram size={16} className="text-[#22C9BC]" />
              <span>Follow @{GARAGE_INFO.instagram}</span>
            </a>
          </div>

          {/* Column 2: 9-Point Services */}
          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-[#22C9BC] mb-4">
              9-POINT MASTER PROTOCOL
            </h4>
            <ul className="space-y-2 text-xs font-mono text-[#8AA6A4]">
              <li className="hover:text-white transition-colors">• Engine Oil + Filter + O-Ring Flush</li>
              <li className="hover:text-white transition-colors">• Air Filter Cleaning / Replacement</li>
              <li className="hover:text-white transition-colors">• Radiator Flush &amp; Coolant Refresh</li>
              <li className="hover:text-white transition-colors">• Wheel &amp; Axle Greasing</li>
              <li className="hover:text-white transition-colors">• Brake Pads 20-30% Inspection</li>
              <li className="hover:text-white transition-colors">• Brake Caliper Cleaning &amp; Greasing</li>
              <li className="hover:text-white transition-colors">• Chain &amp; Front-Sprocket Clean &amp; Lube</li>
              <li className="hover:text-white transition-colors">• Battery Terminal Protection</li>
              <li className="hover:text-white transition-colors">• Lever Greasing &amp; Spark Plug Check</li>
            </ul>
          </div>

          {/* Column 3: Contact & Location */}
          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-[#22C9BC] mb-4">
              WORKSHOP DISPATCH
            </h4>
            <ul className="space-y-3.5 text-xs font-mono text-[#C9DCDC]">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[#14A89C] flex-shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <span>{GARAGE_INFO.address}</span>
                  <a
                    href={GARAGE_INFO.gmapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#22C9BC] hover:text-white underline underline-offset-4 transition-colors w-fit"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-[#14A89C] flex-shrink-0" />
                <a
                  href={GARAGE_INFO.telHref}
                  className="hover:text-[#22C9BC] transition-colors font-semibold text-white"
                >
                  {GARAGE_INFO.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={16} className="text-[#14A89C] flex-shrink-0 mt-0.5" />
                <span>{GARAGE_INFO.hours}</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Fast Booking */}
          <div className="bg-[#0D1313] border border-[#14A89C]/35 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[10px] font-mono text-[#22C9BC] uppercase tracking-wider mb-2">
                <Shield size={14} />
                <span>EXPRESS SERVICE BAY</span>
              </div>
              <h5 className="font-heading font-bold text-base text-white mb-2">
                Ready for Service?
              </h5>
              <p className="text-xs text-[#8AA6A4] font-sans leading-relaxed mb-4">
                Book online via quick form or use our Voice AI assistant in English, தமிழ், or हिन्दी.
              </p>
            </div>

            <div className="flex flex-col gap-2.5">
              <button
                onClick={onOpenBooking}
                className="w-full py-2.5 rounded-xl bg-[#14A89C] hover:bg-[#22C9BC] text-[#060909] font-heading font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                BOOK APPOINTMENT
              </button>
              <a
                href={`https://wa.me/${GARAGE_INFO.whatsappNumber}?text=Hi%20AMG%20Apex%20Moto%20Garage%2C%20I%20would%20like%20to%20book%20a%20two-wheeler%20service%20appointment.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl bg-[#060909] border border-[#14A89C]/45 text-[#22C9BC] hover:bg-[#14A89C]/15 hover:text-white font-mono text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5"
              >
                <MessageSquare size={14} />
                <span>WHATSAPP GARAGE</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#14A89C]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#8AA6A4]">
          <div>
            © {new Date().getFullYear()} {GARAGE_INFO.legalName}. All Rights Reserved.
          </div>

          <div className="flex items-center gap-6">
            <span>INSTAGRAM: @{GARAGE_INFO.instagram}</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-[#C9DCDC] hover:text-[#22C9BC] transition-colors cursor-pointer"
              aria-label="Back to top"
            >
              <span>TOP OF PAGE</span>
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
