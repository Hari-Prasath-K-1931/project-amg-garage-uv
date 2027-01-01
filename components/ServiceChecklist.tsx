"use client";

import React, { useState } from "react";
import { FULL_SERVICES } from "@/data/carData";
import {
  Droplets,
  Wind,
  ThermometerSnowflake,
  Disc,
  ShieldAlert,
  Sliders,
  Link,
  Zap,
  Wrench,
  CheckCircle,
  Clock,
  Award,
  ChevronRight,
  Sparkles,
} from "lucide-react";

interface ServiceChecklistProps {
  onOpenBooking: (serviceName?: string) => void;
}

export default function ServiceChecklist({ onOpenBooking }: ServiceChecklistProps) {
  const [selectedServiceId, setSelectedServiceId] = useState<number>(1);

  const renderIcon = (name: string, className: string = "w-5 h-5") => {
    switch (name) {
      case "Droplets":
        return <Droplets className={className} />;
      case "Wind":
        return <Wind className={className} />;
      case "ThermometerSnowflake":
        return <ThermometerSnowflake className={className} />;
      case "Disc":
        return <Disc className={className} />;
      case "ShieldAlert":
        return <ShieldAlert className={className} />;
      case "Sliders":
        return <Sliders className={className} />;
      case "Link":
        return <Link className={className} />;
      case "Zap":
        return <Zap className={className} />;
      case "Wrench":
      default:
        return <Wrench className={className} />;
    }
  };

  const activeService =
    FULL_SERVICES.find((s) => s.id === selectedServiceId) || FULL_SERVICES[0];

  return (
    <section
      id="services"
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#060909] border-t border-[#14A89C]/15"
    >
      {/* Subtle Logo-Teal Ambient Glows */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#14A89C]/6 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#22C9BC]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0E1414] border border-[#14A89C]/40 text-[#22C9BC] text-xs font-mono tracking-widest uppercase mb-3">
            <Award size={14} className="text-[#22C9BC]" />
            <span>AMG CERTIFIED MASTER PROTOCOL</span>
          </div>

          <h2 className="font-heading font-black text-3xl sm:text-5xl text-white uppercase tracking-tight">
            FULL SERVICE <span className="text-[#14A89C]">FOR BIKES</span>
          </h2>

          <p className="font-mono text-sm sm:text-base text-[#8AA6A4] mt-4 leading-relaxed">
            Every two-wheeler entering AMG Apex Moto Garage goes through our uncompromising 9-point master engineering standard. No skipped steps. Zero compromises.
          </p>
        </div>

        {/* 9-Point Grid & Detail Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            {FULL_SERVICES.map((item) => {
              const isSelected = item.id === selectedServiceId;
              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedServiceId(item.id)}
                  className={`cursor-pointer rounded-xl p-4 transition-all duration-200 border flex items-center justify-between group ${
                    isSelected
                      ? "bg-[#111919] border-[#14A89C] shadow-[0_0_24px_rgba(20,168,156,0.22)]"
                      : "bg-[#0C1111] border-[#14A89C]/12 hover:border-[#14A89C]/40 hover:bg-[#0F1616]"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center font-heading font-black text-sm flex-shrink-0 transition-colors ${
                        isSelected
                          ? "bg-[#14A89C] text-[#060909]"
                          : "bg-[#060909] border border-[#14A89C]/20 text-[#8AA6A4] group-hover:text-white"
                      }`}
                    >
                      {item.step}
                    </div>

                    <div
                      className={`p-2 rounded-lg transition-colors ${
                        isSelected
                          ? "text-[#22C9BC] bg-[#14A89C]/15"
                          : "text-[#8AA6A4] bg-[#060909]"
                      }`}
                    >
                      {renderIcon(item.iconName)}
                    </div>

                    <div className="flex flex-col">
                      <div className="font-heading font-bold text-sm sm:text-base text-white group-hover:text-[#22C9BC] transition-colors">
                        {item.title}
                      </div>
                      <div className="text-xs font-mono text-[#14A89C]">
                        {item.tagline}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`hidden sm:inline-block text-[10px] font-mono font-bold px-2 py-0.5 rounded uppercase border ${
                        item.importance === "CRITICAL"
                          ? "bg-white/10 text-white border-white/25"
                          : item.importance === "HIGH"
                          ? "bg-[#14A89C]/15 text-[#22C9BC] border-[#14A89C]/40"
                          : "bg-[#0E7C73]/20 text-[#C9DCDC] border-[#0E7C73]/40"
                      }`}
                    >
                      {item.importance}
                    </span>
                    <ChevronRight
                      size={18}
                      className={`transition-transform duration-200 ${
                        isSelected
                          ? "text-[#22C9BC] translate-x-1"
                          : "text-[#8AA6A4]/50 group-hover:text-[#22C9BC]"
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Detail Card */}
          <div className="lg:col-span-5 sticky top-24">
            <div className="bg-[#0D1313] border border-[#14A89C]/45 rounded-2xl p-6 sm:p-8 shadow-2xl shadow-black/80 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-36 h-36 bg-[#14A89C]/10 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center justify-between border-b border-[#14A89C]/18 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <span className="font-heading font-black text-2xl text-[#22C9BC]">
                    POINT #{activeService.step}
                  </span>
                  <span className="text-[#8AA6A4] font-mono">/ 09</span>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-xs text-[#C9DCDC] bg-[#060909] px-2.5 py-1 rounded-md border border-[#14A89C]/25">
                  <Clock size={13} className="text-[#22C9BC]" />
                  <span>Est: {activeService.duration}</span>
                </div>
              </div>

              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-2xl bg-[#060909] border border-[#14A89C]/40 flex items-center justify-center text-[#22C9BC] shadow-lg">
                  {renderIcon(activeService.iconName, "w-7 h-7")}
                </div>
                <div>
                  <h3 className="font-heading font-black text-xl text-white">
                    {activeService.title}
                  </h3>
                  <div className="text-xs font-mono text-[#14A89C] font-semibold mt-0.5">
                    {activeService.tagline}
                  </div>
                </div>
              </div>

              <div className="my-6">
                <div className="text-xs font-mono text-[#8AA6A4] uppercase tracking-widest mb-2">
                  AMG WORKSHOP PROCEDURE:
                </div>
                <p className="text-sm font-sans text-[#E6F4F3] leading-relaxed bg-[#060909]/80 p-4 rounded-xl border border-[#14A89C]/15">
                  {activeService.description}
                </p>
              </div>

              <div className="bg-[#14A89C]/10 border border-[#14A89C]/35 p-4 rounded-xl mb-6">
                <div className="flex items-center gap-2 text-xs font-mono text-[#22C9BC] font-bold uppercase mb-1">
                  <Sparkles size={14} />
                  <span>AMG QUALITY GUARANTEE</span>
                </div>
                <p className="text-xs text-[#C9DCDC] font-mono">
                  {activeService.amgGuarantee}
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <button
                  onClick={() => onOpenBooking(activeService.title)}
                  className="w-full py-3.5 rounded-xl bg-[#14A89C] hover:bg-[#22C9BC] text-[#060909] font-heading font-black text-sm uppercase tracking-wider hover:shadow-[0_0_24px_rgba(34,201,188,0.5)] transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <CheckCircle size={17} />
                  <span>BOOK THIS SERVICE</span>
                </button>

                <button
                  onClick={() => onOpenBooking("Complete 9-Point Full Bike Service")}
                  className="w-full py-2.5 rounded-xl border border-[#14A89C]/30 hover:border-[#22C9BC] text-[#C9DCDC] hover:text-white font-mono text-xs uppercase tracking-wider transition-colors text-center cursor-pointer"
                >
                  OR BOOK ALL 9 POINTS (RECOMMENDED)
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
