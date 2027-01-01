"use client";

import React, { useState } from "react";
import { BikeServiceProfile } from "@/data/carData";
import {
  Droplets,
  Wrench,
  Cpu,
  ShieldCheck,
  ThermometerSnowflake,
  Sliders,
  Zap,
  Activity,
} from "lucide-react";

interface SpecsGridProps {
  bike: BikeServiceProfile;
  onOpenBooking: () => void;
}

export default function SpecsGrid({ bike, onOpenBooking }: SpecsGridProps) {
  const [activeTab, setActiveTab] = useState<"fluids" | "tolerances" | "diagnostics">(
    "fluids"
  );

  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#090D0D] border-t border-[#14A89C]/15 hud-grid">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-[#22C9BC] uppercase mb-2">
              <span className="w-2 h-2 rounded-full bg-[#14A89C] animate-ping" />
              <span>AMG GARAGE PROTOCOL // WORKSHOP MATRIX</span>
            </div>
            <h2 className="font-heading font-black text-3xl sm:text-5xl text-white uppercase tracking-tight">
              DIAGNOSTIC &amp; <span className="text-[#14A89C]">SERVICE MATRIX</span>
            </h2>
            <p className="font-mono text-sm text-[#8AA6A4] mt-2 max-w-xl">
              Precision inspection benchmarks calibrated for{" "}
              <span className="text-white font-bold">{bike.name}</span> and all modern two-wheelers.
            </p>
          </div>

          {/* Tab Filter */}
          <div className="flex items-center bg-[#060909] p-1.5 rounded-xl border border-[#14A89C]/25">
            <button
              onClick={() => setActiveTab("fluids")}
              className={`px-4 py-2 rounded-lg text-xs font-heading font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "fluids"
                  ? "bg-[#14A89C] text-[#060909] shadow-[0_0_16px_rgba(20,168,156,0.4)]"
                  : "text-[#8AA6A4] hover:text-white"
              }`}
            >
              Fluids &amp; Lube
            </button>
            <button
              onClick={() => setActiveTab("tolerances")}
              className={`px-4 py-2 rounded-lg text-xs font-heading font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "tolerances"
                  ? "bg-[#14A89C] text-[#060909] shadow-[0_0_16px_rgba(20,168,156,0.4)]"
                  : "text-[#8AA6A4] hover:text-white"
              }`}
            >
              Wear &amp; Tolerances
            </button>
            <button
              onClick={() => setActiveTab("diagnostics")}
              className={`px-4 py-2 rounded-lg text-xs font-heading font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "diagnostics"
                  ? "bg-[#14A89C] text-[#060909] shadow-[0_0_16px_rgba(20,168,156,0.4)]"
                  : "text-[#8AA6A4] hover:text-white"
              }`}
            >
              OBD &amp; Electrical
            </button>
          </div>
        </div>

        {/* Tab 1: Fluids & Lubrication */}
        {activeTab === "fluids" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#0E1414] border border-[#14A89C]/15 hover:border-[#14A89C]/60 rounded-2xl p-6 transition-all duration-300 hover:shadow-2xl hover:shadow-black/70 group">
              <div className="w-12 h-12 rounded-xl bg-[#060909] border border-[#14A89C]/35 flex items-center justify-center text-[#22C9BC] mb-4 group-hover:scale-110 transition-transform">
                <Droplets size={22} />
              </div>
              <div className="text-[11px] font-mono text-[#8AA6A4] uppercase tracking-widest">
                CRANKCASE FLUSH &amp; FILTER
              </div>
              <div className="text-lg font-heading font-black text-white mt-1">
                Ester Synthetic Oil
              </div>
              <div className="text-xs text-[#C9DCDC]/80 mt-2 font-mono leading-relaxed">
                Motul 7100 / 300V Ester flush. OEM micro-particle filter &amp; brand new crush washer / O-ring to prevent weeping.
              </div>
              <div className="mt-4 pt-4 border-t border-[#14A89C]/12 flex justify-between text-[11px] font-mono text-[#22C9BC]">
                <span>DRAIN TORQUE: SPEC</span>
                <span>ZERO SEEPAGE</span>
              </div>
            </div>

            <div className="bg-[#0E1414] border border-[#14A89C]/15 hover:border-[#14A89C]/60 rounded-2xl p-6 transition-all duration-300 hover:shadow-2xl hover:shadow-black/70 group">
              <div className="w-12 h-12 rounded-xl bg-[#060909] border border-[#14A89C]/35 flex items-center justify-center text-[#22C9BC] mb-4 group-hover:scale-110 transition-transform">
                <ThermometerSnowflake size={22} />
              </div>
              <div className="text-[11px] font-mono text-[#8AA6A4] uppercase tracking-widest">
                COOLANT PURGE &amp; REFRESH
              </div>
              <div className="text-lg font-heading font-black text-white mt-1">
                Glycol Anti-Freeze Circuit
              </div>
              <div className="text-xs text-[#C9DCDC]/80 mt-2 font-mono leading-relaxed">
                De-mineralized flush removing scale and calcification. Boiling threshold up to 135°C eliminates traffic overheating.
              </div>
              <div className="mt-4 pt-4 border-t border-[#14A89C]/12 flex justify-between text-[11px] font-mono">
                <span className="text-[#8AA6A4]">BOILING: 135°C MAX</span>
                <span className="text-[#22C9BC]">AIR-BLED</span>
              </div>
            </div>

            <div className="bg-[#0E1414] border border-[#14A89C]/15 hover:border-[#14A89C]/60 rounded-2xl p-6 transition-all duration-300 hover:shadow-2xl hover:shadow-black/70 group">
              <div className="w-12 h-12 rounded-xl bg-[#060909] border border-[#14A89C]/35 flex items-center justify-center text-[#22C9BC] mb-4 group-hover:scale-110 transition-transform">
                <Sliders size={22} />
              </div>
              <div className="text-[11px] font-mono text-[#8AA6A4] uppercase tracking-widest">
                HYDRAULIC BRAKE FLUID
              </div>
              <div className="text-lg font-heading font-black text-white mt-1">
                DOT 4 / 5.1 High-Temp
              </div>
              <div className="text-xs text-[#C9DCDC]/80 mt-2 font-mono leading-relaxed">
                Digital moisture pen test. Complete reservoir &amp; line bleed to eliminate sponge brake lever and vapor lock.
              </div>
              <div className="mt-4 pt-4 border-t border-[#14A89C]/12 flex justify-between text-[11px] font-mono">
                <span className="text-[#8AA6A4]">MOISTURE: &lt; 1.0%</span>
                <span className="text-[#22C9BC]">CRISP BITE</span>
              </div>
            </div>

            <div className="bg-[#0E1414] border border-[#14A89C]/15 hover:border-[#14A89C]/60 rounded-2xl p-6 transition-all duration-300 hover:shadow-2xl hover:shadow-black/70 group">
              <div className="w-12 h-12 rounded-xl bg-[#060909] border border-[#14A89C]/35 flex items-center justify-center text-[#22C9BC] mb-4 group-hover:scale-110 transition-transform">
                <Wrench size={22} />
              </div>
              <div className="text-[11px] font-mono text-[#8AA6A4] uppercase tracking-widest">
                AXLE &amp; BEARING LUBRICATION
              </div>
              <div className="text-lg font-heading font-black text-white mt-1">
                Lithium Complex Grease
              </div>
              <div className="text-xs text-[#C9DCDC]/80 mt-2 font-mono leading-relaxed">
                Wheel hub disassembly, cleaning scored dust seals, and high-temp grease repacking for frictionless rotation.
              </div>
              <div className="mt-4 pt-4 border-t border-[#14A89C]/12 flex justify-between text-[11px] font-mono">
                <span className="text-[#8AA6A4]">BEARINGS: CHECKED</span>
                <span className="text-[#22C9BC]">FREE SPIN</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Wear & Tolerances */}
        {activeTab === "tolerances" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#0E1414] border border-[#14A89C]/20 hover:border-[#22C9BC]/60 rounded-2xl p-6 transition-colors">
              <div className="text-[11px] font-mono text-[#8AA6A4] uppercase mb-1">
                BRAKE PAD SAFETY THRESHOLD
              </div>
              <h3 className="font-heading text-xl font-bold text-white mb-2">
                The 20% - 30% Thickness Rule
              </h3>
              <p className="text-sm text-[#C9DCDC]/85 font-sans leading-relaxed">
                Digital vernier measurement of remaining ceramic/sintered friction material. Never risk gouging brake discs or experiencing sudden brake fade.
              </p>
              <div className="mt-4 pt-4 border-t border-[#14A89C]/12 flex justify-between text-xs font-mono">
                <span className="text-[#8AA6A4]">SAFETY LIMIT: 1.5MM</span>
                <span className="text-[#22C9BC]">VERIFIED</span>
              </div>
            </div>

            <div className="bg-[#0E1414] border border-[#14A89C]/20 hover:border-[#22C9BC]/60 rounded-2xl p-6 transition-colors">
              <div className="text-[11px] font-mono text-[#8AA6A4] uppercase mb-1">
                DRIVE CHAIN &amp; SPROCKETS
              </div>
              <h3 className="font-heading text-xl font-bold text-white mb-2">
                Laser Collinearity &amp; 25-30mm Slack
              </h3>
              <p className="text-sm text-[#C9DCDC]/85 font-sans leading-relaxed">
                Front and rear sprockets aligned with laser tool to eliminate diagonal link wear. Front sprocket cover removed to clear caked road grime.
              </p>
              <div className="mt-4 pt-4 border-t border-[#14A89C]/12 flex justify-between text-xs font-mono">
                <span className="text-[#8AA6A4]">CERAMIC LUBE: APPLIED</span>
                <span className="text-[#22C9BC]">0.0° ALIGNED</span>
              </div>
            </div>

            <div className="bg-[#0E1414] border border-[#14A89C]/20 hover:border-[#22C9BC]/60 rounded-2xl p-6 transition-colors">
              <div className="text-[11px] font-mono text-[#8AA6A4] uppercase mb-1">
                IGNITION &amp; SPARK CALIBRATION
              </div>
              <h3 className="font-heading text-xl font-bold text-white mb-2">
                Spark Gap Set to 0.8mm – 0.9mm
              </h3>
              <p className="text-sm text-[#C9DCDC]/85 font-sans leading-relaxed">
                Feeler-gauge electrode setting, thread anti-seize coating, and carbon ultrasonic blast to guarantee reliable single-thumb cold starts.
              </p>
              <div className="mt-4 pt-4 border-t border-[#14A89C]/12 flex justify-between text-xs font-mono">
                <span className="text-[#8AA6A4]">PLUG HEALTH: TESTED</span>
                <span className="text-[#22C9BC]">INSTANT SPARK</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: OBD & Electrical */}
        {activeTab === "diagnostics" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#0E1414] border border-[#14A89C]/20 hover:border-[#22C9BC]/60 rounded-2xl p-6 transition-colors">
              <div className="flex items-center gap-2 text-xs font-mono text-[#22C9BC] mb-2">
                <Cpu size={16} />
                <span>MULTI-BRAND OBD-II SCANNER</span>
              </div>
              <h3 className="font-heading text-lg font-bold text-white mb-2">
                DTC Fault Code &amp; TPS Reset
              </h3>
              <p className="text-xs text-[#C9DCDC]/80 font-mono leading-relaxed">
                Direct ECU connection for Yamaha, KTM, TVS, and Hero bikes. Clear check engine warnings, reset TPS, and log live lambda fuel trims.
              </p>
            </div>

            <div className="bg-[#0E1414] border border-[#14A89C]/20 hover:border-[#22C9BC]/60 rounded-2xl p-6 transition-colors">
              <div className="flex items-center gap-2 text-xs font-mono text-[#22C9BC] mb-2">
                <Zap size={16} />
                <span>BATTERY CCA LOAD TEST</span>
              </div>
              <h3 className="font-heading text-lg font-bold text-white mb-2">
                Cold Cranking Amps &amp; Voltage
              </h3>
              <p className="text-xs text-[#C9DCDC]/80 font-mono leading-relaxed">
                Electronic load testing under cranking condition (12.4V+ min threshold). Terminal desulfation and dielectric protection coating.
              </p>
            </div>

            <div className="bg-[#0E1414] border border-[#14A89C]/20 hover:border-[#22C9BC]/60 rounded-2xl p-6 transition-colors">
              <div className="flex items-center gap-2 text-xs font-mono text-[#22C9BC] mb-2">
                <Activity size={16} />
                <span>STATOR &amp; RR UNIT TEST</span>
              </div>
              <h3 className="font-heading text-lg font-bold text-white mb-2">
                14.2V Regulated Charging Output
              </h3>
              <p className="text-xs text-[#C9DCDC]/80 font-mono leading-relaxed">
                Testing 3-phase AC stator voltage and rectifier-regulator health at 5,000 RPM to protect ECUs and LED headlights from spikes.
              </p>
            </div>
          </div>
        )}

        {/* Bottom Banner */}
        <div className="mt-12 bg-gradient-to-r from-[#060909] via-[#0F1A1A] to-[#060909] border border-[#14A89C]/35 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#14A89C]/12 border border-[#14A89C]/40 flex items-center justify-center text-[#22C9BC] flex-shrink-0">
              <ShieldCheck size={28} />
            </div>
            <div>
              <div className="text-xs font-mono text-[#22C9BC] uppercase tracking-wider">
                AMG GARAGE SERVICE GUARANTEE
              </div>
              <h4 className="font-heading text-lg sm:text-xl font-bold text-white">
                Book our Complete 9-Point Service for your {bike.name}
              </h4>
              <p className="text-xs text-[#8AA6A4] font-mono mt-0.5">
                Live WhatsApp photo updates &amp; digital torque-wrench checklist on every bike.
              </p>
            </div>
          </div>

          <button
            onClick={onOpenBooking}
            className="flex-shrink-0 px-6 py-3.5 rounded-xl bg-[#14A89C] hover:bg-[#22C9BC] text-[#060909] font-heading font-black text-xs uppercase tracking-widest hover:shadow-[0_0_24px_rgba(34,201,188,0.5)] transition-all cursor-pointer"
          >
            BOOK SERVICE APPOINTMENT
          </button>
        </div>
      </div>
    </section>
  );
}
