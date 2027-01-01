"use client";

import React from "react";
import {
  Gauge,
  Cpu,
  ShieldCheck,
  Wrench,
  Sparkles,
  Camera,
  Layers,
} from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: <Gauge className="w-6 h-6 text-[#22C9BC]" />,
      title: "Chassis Dyno & 4-Gas Analyzer",
      description:
        "Every bike tuned at AMG is verified on our roller dynamometer. Measure real rear-wheel horsepower, torque curve, and lambda AFR mixture with racing precision.",
      stat: "±0.1 HP PRECISION",
    },
    {
      icon: <Cpu className="w-6 h-6 text-[#22C9BC]" />,
      title: "OBD-II Multi-Brand ECU Diagnostics",
      description:
        "Diagnostic telemetry for Yamaha, KTM, TVS, Hero, and Bajaj. Clear stored DTC fault codes, recalibrate TPS throttle position, and inspect live sensor trims.",
      stat: "100% OEM PROTOCOLS",
    },
    {
      icon: <Sparkles className="w-6 h-6 text-[#22C9BC]" />,
      title: "Ultrasonic Parts Decontamination",
      description:
        "Micro-cavitation solvent cleaning for carburetors, fuel injectors, and brake calipers to eliminate baked-on carbon sludge and dirt varnish.",
      stat: "40 KHZ ULTRASONIC",
    },
    {
      icon: <Camera className="w-6 h-6 text-[#22C9BC]" />,
      title: "Live WhatsApp Photo & Video Proof",
      description:
        "No hidden surprises. We photograph your worn brake pads against vernier calipers, drained oil color, and old spark plugs, sending updates directly to your chat.",
      stat: "TRANSPARENCY FIRST",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#22C9BC]" />,
      title: "100% Genuine Fluids & OEM Spares",
      description:
        "We stock certified Motul 300V / 7100 Ester synthetics, Brembo brake fluids, and factory-sealed OEM parts. Zero grey-market substitutes.",
      stat: "SEALED BOTTLE",
    },
    {
      icon: <Wrench className="w-6 h-6 text-[#22C9BC]" />,
      title: "Digital Torque Wrench Protocol",
      description:
        "Every axle bolt, brake caliper mount, and engine drain plug is tightened using calibrated digital click torque wrenches to factory service specifications.",
      stat: "TORQUE SPEC LOGGED",
    },
  ];

  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#090D0D] border-t border-[#14A89C]/15 hud-grid-cyan">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#060909] border border-[#14A89C]/40 text-[#22C9BC] text-xs font-mono tracking-widest uppercase mb-3">
            <Layers size={14} />
            <span>THE AMG WORKSHOP STANDARD</span>
          </div>

          <h2 className="font-heading font-black text-3xl sm:text-5xl text-white uppercase tracking-tight">
            ENGINEERED{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22C9BC] to-[#14A89C]">
              WITHOUT COMPROMISE
            </span>
          </h2>

          <p className="font-mono text-sm sm:text-base text-[#8AA6A4] mt-4 leading-relaxed">
            We operate like a professional paddock racing team. State-of-the-art diagnostic machinery, clean workshop bays, and certified two-wheeler technicians.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className="bg-[#0E1414]/90 border border-[#14A89C]/15 hover:border-[#22C9BC]/55 rounded-2xl p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/80 group"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#060909] border border-[#14A89C]/30 flex items-center justify-center group-hover:scale-110 group-hover:border-[#22C9BC] transition-all">
                  {feat.icon}
                </div>
                <span className="font-mono text-[10px] tracking-widest px-2.5 py-1 rounded bg-[#060909] text-[#8AA6A4] border border-[#14A89C]/20 uppercase">
                  {feat.stat}
                </span>
              </div>

              <h3 className="font-heading font-bold text-lg text-white mb-2 group-hover:text-[#22C9BC] transition-colors">
                {feat.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#C9DCDC]/80 font-sans leading-relaxed">
                {feat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
