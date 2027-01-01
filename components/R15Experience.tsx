"use client";

import React from "react";
import { motion, MotionValue, useTransform } from "framer-motion";
import { BikeServiceProfile } from "@/data/carData";
import {
  Wrench,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Sparkles,
  ClipboardList,
} from "lucide-react";

interface R15ExperienceProps {
  scrollYProgress: MotionValue<number>;
  bike: BikeServiceProfile;
  onOpenBooking: () => void;
}

export default function R15Experience({
  scrollYProgress,
  bike,
  onOpenBooking,
}: R15ExperienceProps) {
  // Keep each stage readable through short, synchronized handoffs.
  const heroOpacity = useTransform(scrollYProgress, [0, 0.26, 0.30], [1, 1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.26, 0.30], [0, 0, -24]);
  const heroPointer = useTransform(heroOpacity, (v) => (v > 0.25 ? "auto" : "none"));

  // Stage 2: 26% -> 65%
  const designOpacity = useTransform(
    scrollYProgress,
    [0.26, 0.30, 0.62, 0.65],
    [0, 1, 1, 0]
  );
  const designY = useTransform(
    scrollYProgress,
    [0.26, 0.30, 0.62, 0.65],
    [24, 0, 0, -24]
  );

  // Stage 3: 62% -> 100%
  const engineOpacity = useTransform(
    scrollYProgress,
    [0.62, 0.65, 1.0],
    [0, 1, 1]
  );
  const engineY = useTransform(scrollYProgress, [0.62, 0.65, 1.0], [24, 0, 0]);
  const enginePointer = useTransform(engineOpacity, (v) => (v > 0.25 ? "auto" : "none"));

  const rotationDegrees = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const rotationText = useTransform(rotationDegrees, (v) => `${Math.round(v)}°`);

  return (
    <div className="relative w-full h-full pointer-events-none select-none overflow-hidden">
      {/* Top Telemetry Row — safely BELOW the fixed navbar */}
      <div className="absolute top-[74px] sm:top-[80px] left-4 right-4 sm:left-10 sm:right-10 flex items-center justify-between font-mono text-[10px]">
        <div className="flex items-center gap-2 text-[#14A89C]/80">
          <span className="w-2 h-2 border-l border-t border-[#14A89C]"></span>
          <span className="hidden sm:inline">AMG_BAY_TELEMETRY // INTAKE SCAN</span>
          <span className="sm:hidden">AMG BAY // SCAN</span>
        </div>

        <div className="flex items-center gap-2 text-[#8AA6A4]">
          <span>360° ROTATION:</span>
          <motion.span className="text-[#22C9BC] font-bold">
            {rotationText}
          </motion.span>
          <span className="w-2 h-2 border-r border-t border-[#14A89C]"></span>
        </div>
      </div>

      {/* =====================================================================
          STAGE 1: WORKSHOP INTAKE (0% - 34%) — Absolutely positioned, centered
         ===================================================================== */}
      <motion.div
        style={{ opacity: heroOpacity, y: heroY }}
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-5 sm:px-10 lg:px-14 pt-10"
      >
        <div className="max-w-xl flex flex-col items-start gap-3 sm:gap-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#060909]/85 border border-[#14A89C]/45 text-[#22C9BC] text-[10px] sm:text-[11px] font-mono tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22C9BC] animate-pulse"></span>
            <span>WORKSHOP INTAKE</span>
            <span className="text-[#14A89C]/40">|</span>
            <span className="text-white font-bold">{bike.category}</span>
          </div>

          <div className="flex flex-col">
            <h1 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight text-white uppercase drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)] leading-[1.05]">
              {bike.name}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#22C9BC] via-[#14A89C] to-white text-xl sm:text-3xl lg:text-4xl mt-1.5">
                SERVICE &amp; DIAGNOSTICS
              </span>
            </h1>
            <p className="font-mono text-xs sm:text-sm text-[#C9DCDC] tracking-wider mt-2 max-w-md drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
              Recommended Interval:{" "}
              <span className="text-[#22C9BC] font-bold">
                {bike.recommendedServiceInterval}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-1">
            <div className="bg-[#090E0E]/88 border border-[#14A89C]/35 px-4 py-2 rounded-xl backdrop-blur-sm">
              <span className="block font-mono text-[9px] sm:text-[10px] text-[#8AA6A4] uppercase tracking-widest">
                FULL SERVICE ESTIMATE
              </span>
              <span className="font-heading text-base sm:text-xl font-black text-white">
                {bike.servicePackageEstimate}
              </span>
            </div>

            <motion.div style={{ pointerEvents: heroPointer }}>
              <button
                onClick={onOpenBooking}
                className="flex items-center gap-2.5 px-5 sm:px-7 py-3 rounded-xl font-heading text-xs sm:text-sm font-black tracking-widest uppercase bg-[#14A89C] hover:bg-[#22C9BC] text-[#060909] hover:shadow-[0_0_28px_rgba(34,201,188,0.55)] transition-all active:scale-95 cursor-pointer"
              >
                <span>BOOK APPOINTMENT</span>
                <ArrowRight size={16} />
              </button>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-1 w-full max-w-lg">
            <div className="border-l-2 border-[#14A89C] pl-3 py-1.5 bg-[#060909]/78 rounded-r-lg">
              <div className="text-[9px] font-mono text-[#8AA6A4]">ENGINE OIL</div>
              <div className="text-[11px] font-mono font-bold text-white truncate">
                {bike.intakeDiagnostics.engineOilStatus.split(" ")[0]} FLUSH DUE
              </div>
            </div>
            <div className="border-l-2 border-[#22C9BC] pl-3 py-1.5 bg-[#060909]/78 rounded-r-lg">
              <div className="text-[9px] font-mono text-[#8AA6A4]">BRAKE PADS</div>
              <div className="text-[11px] font-mono font-bold text-[#22C9BC] truncate">
                {bike.intakeDiagnostics.brakePadWear.split("(")[0].trim()}
              </div>
            </div>
            <div className="border-l-2 border-white/40 pl-3 py-1.5 bg-[#060909]/78 rounded-r-lg">
              <div className="text-[9px] font-mono text-[#8AA6A4]">BAY TIME</div>
              <div className="text-[11px] font-mono font-bold text-white flex items-center gap-1">
                <Clock size={11} className="text-[#22C9BC]" />
                <span>{bike.turnaroundTime}</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* =====================================================================
          STAGE 2: CHASSIS, BRAKE & SUSPENSION (28% - 68%) — Centered Left
         ===================================================================== */}
      <motion.div
        style={{ opacity: designOpacity, y: designY }}
        className="absolute inset-x-5 mx-auto top-1/2 -translate-y-1/2 pt-8 max-w-lg lg:left-14 lg:right-auto lg:mx-0 lg:max-w-[calc((100vw-8rem)/2)]"
      >
        <div className="flex flex-col gap-3.5 bg-[#0A1010]/88 border border-[#14A89C]/40 p-5 sm:p-7 rounded-2xl shadow-2xl backdrop-blur-sm">
          <div className="flex items-center gap-2 text-[11px] font-mono tracking-widest text-[#22C9BC]">
            <ClipboardList size={15} className="text-[#22C9BC] flex-shrink-0" />
            <span>STAGE 02 // CHASSIS, BRAKE &amp; SUSPENSION</span>
          </div>

          <h2 className="font-heading font-black text-xl sm:text-3xl text-white uppercase tracking-tight leading-tight">
            {bike.inspectionFocus.title}
          </h2>

          <p className="text-xs sm:text-sm text-[#C9DCDC] font-sans leading-relaxed border-l-2 border-[#14A89C] pl-3.5">
            {bike.inspectionFocus.description}
          </p>

          <div className="grid grid-cols-1 gap-2">
            {bike.inspectionFocus.checkpoints.map((point, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2.5 text-[11px] sm:text-xs font-mono text-[#E8F5F4] bg-[#060909]/80 px-3 py-2 rounded-lg border border-[#14A89C]/15"
              >
                <CheckCircle2 size={13} className="text-[#22C9BC] flex-shrink-0" />
                <span>{point}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[#14A89C]/15 text-[10px] font-mono text-[#8AA6A4]">
            <span>AMG 9-POINT PROTOCOL: ACTIVE</span>
            <span className="text-[#22C9BC]">CERTIFIED BAY</span>
          </div>
        </div>
      </motion.div>

      {/* =====================================================================
          STAGE 3: ENGINE OVERHAUL & DYNO (62% - 100%) — Centered Right
         ===================================================================== */}
      <motion.div
        style={{ opacity: engineOpacity, y: engineY }}
        className="absolute inset-x-5 mx-auto top-1/2 -translate-y-1/2 pt-8 max-w-lg lg:right-14 lg:left-auto lg:mx-0 lg:max-w-[calc((100vw-8rem)/2)]"
      >
        <div className="flex flex-col items-end text-right gap-3.5 bg-[#0A1010]/88 border border-[#14A89C]/40 p-5 sm:p-7 rounded-2xl shadow-2xl backdrop-blur-sm">
          <div className="flex items-center gap-2 text-[11px] font-mono tracking-widest text-[#22C9BC]">
            <span>STAGE 03 // ENGINE OVERHAUL &amp; DYNO CHECK</span>
            <Wrench size={15} className="text-[#22C9BC] flex-shrink-0" />
          </div>

          <h2 className="font-heading font-black text-xl sm:text-3xl text-white uppercase tracking-tight leading-tight">
            {bike.powertrainTune.title}
          </h2>

          <p className="text-xs sm:text-sm text-[#C9DCDC] font-sans leading-relaxed border-r-2 border-[#14A89C] pr-3.5 text-right">
            {bike.powertrainTune.description}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full">
            {bike.powertrainTune.keyMetrics.map((stat, idx) => (
              <div
                key={idx}
                className="bg-[#060909]/85 border border-[#14A89C]/20 p-2 rounded-xl text-center"
              >
                <div className="text-[9px] font-mono text-[#8AA6A4] uppercase">
                  {stat.label}
                </div>
                <div className="text-sm sm:text-base font-heading font-black text-[#22C9BC]">
                  {stat.value}
                  <span className="block text-[9px] font-mono text-[#C9DCDC]">
                    {stat.unit}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="w-full bg-[#14A89C]/10 border border-[#14A89C]/35 p-3 rounded-xl flex items-center justify-between text-left gap-3">
            <div className="flex items-start gap-2">
              <Sparkles size={15} className="text-[#22C9BC] flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-[10px] font-heading font-bold text-white uppercase">
                  RESOLVES COMMON ISSUES
                </div>
                <div className="text-[10px] text-[#C9DCDC] font-mono leading-snug">
                  {bike.commonIssuesFixed}
                </div>
              </div>
            </div>
            <motion.div style={{ pointerEvents: enginePointer }} className="flex-shrink-0">
              <button
                onClick={onOpenBooking}
                className="px-3.5 py-2 rounded-lg bg-[#14A89C] hover:bg-[#22C9BC] text-[#060909] font-heading text-[11px] font-bold transition-all active:scale-95 cursor-pointer"
              >
                BOOK BAY
              </button>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Bottom Row: Scroll Cue & Corner Brackets */}
      <div className="absolute bottom-4 left-4 right-4 sm:left-10 sm:right-10 flex items-end justify-between">
        <div className="hidden md:flex font-mono text-[10px] text-[#8AA6A4]/75 items-center gap-2">
          <span className="w-2 h-2 border-l border-b border-[#14A89C]/50"></span>
          <span>KURUDAMPALAYAM // CERTIFIED BAY</span>
        </div>

        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="mx-auto flex flex-col items-center gap-0.5 text-[10px] font-mono tracking-widest text-[#14A89C]"
        >
          <span>SCROLL TO INSPECT 360°</span>
          <ChevronDown size={14} className="text-[#22C9BC]" />
        </motion.div>

        <div className="hidden md:flex font-mono text-[10px] text-[#8AA6A4]/75 items-center gap-2 text-right">
          <span>GENUINE MOTUL &amp; OEM PARTS</span>
          <span className="w-2 h-2 border-r border-b border-[#14A89C]/50"></span>
        </div>
      </div>
    </div>
  );
}
