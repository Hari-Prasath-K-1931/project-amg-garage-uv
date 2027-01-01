"use client";

import React, { useState, useEffect } from "react";
import { BIKES, FULL_SERVICES, GARAGE_INFO } from "@/data/carData";
import VoiceBookingAssistant, { BookingFields } from "@/components/VoiceBookingAssistant";
import {
  X,
  Calendar,
  Clock,
  Phone,
  User,
  Bike,
  Wrench,
  CheckCircle,
  MessageSquare,
  ShieldCheck,
  Send,
  Mic,
  ClipboardList,
  PenLine,
} from "lucide-react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultBikeId?: string;
  defaultServiceName?: string;
}

export default function BookingModal({
  isOpen,
  onClose,
  defaultBikeId = "r15",
  defaultServiceName = "Complete 9-Point Full Bike Service",
}: BookingModalProps) {
  const [mode, setMode] = useState<"form" | "voice">("form");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedBike, setSelectedBike] = useState(
    BIKES.find((b) => b.id === defaultBikeId)?.name || "Yamaha R15 V4"
  );
  const [customBike, setCustomBike] = useState("");
  const [selectedService, setSelectedService] = useState(defaultServiceName);
  const [customService, setCustomService] = useState("");
  const [preferredDate, setPreferredDate] = useState(
    new Date(Date.now() + 86400000).toISOString().split("T")[0]
  );
  const [preferredTime, setPreferredTime] = useState("08:30 AM - 10:30 AM");
  const [notes, setNotes] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [confirmationCode, setConfirmationCode] = useState("");

  // Sync defaults when modal opens for a specific bike/service
  useEffect(() => {
    if (isOpen) {
      const bikeObj = BIKES.find((b) => b.id === defaultBikeId);
      if (bikeObj) setSelectedBike(bikeObj.name);
      if (defaultServiceName) setSelectedService(defaultServiceName);
    }
  }, [isOpen, defaultBikeId, defaultServiceName]);

  // Stop speech when closing modal
  const handleClose = () => {
    try {
      window.speechSynthesis?.cancel();
    } catch {
      // ignore
    }
    setIsSubmitted(false);
    setMode("form");
    onClose();
  };

  if (!isOpen) return null;

  const isOtherService = selectedService === "OTHER";
  const isOtherBike = selectedBike === "Other Two Wheeler";

  const resolvedBike = isOtherBike
    ? customBike.trim() || "Other Two Wheeler"
    : selectedBike;

  const resolvedService = isOtherService
    ? customService.trim() || "Custom Service Request"
    : selectedService;

  const triggerConfirm = () => {
    const code = `AMG-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmationCode(code);
    try {
      window.speechSynthesis?.cancel();
    } catch {
      // ignore
    }
    setIsSubmitted(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    triggerConfirm();
  };

  const generateWhatsAppUrl = () => {
    const text = encodeURIComponent(
      `🏍️ *AMG APEX MOTO GARAGE - SERVICE BOOKING*\n` +
        `----------------------------------------\n` +
        `👤 *Rider Name:* ${name || "Rider"}\n` +
        `📞 *Contact:* ${phone || "Not provided"}\n` +
        `🏍️ *Motorcycle:* ${resolvedBike}\n` +
        `🔧 *Service:* ${resolvedService}\n` +
        `📅 *Preferred Date:* ${preferredDate}\n` +
        `⏰ *Time Slot:* ${preferredTime}\n` +
        (notes ? `📝 *Notes:* ${notes}\n` : "") +
        `----------------------------------------\n` +
        `📍 ${GARAGE_INFO.address}\n` +
        `_Request sent via AMG Apex Moto Portal_`
    );
    return `https://wa.me/${GARAGE_INFO.whatsappNumber}?text=${text}`;
  };

  const handleWhatsAppRedirect = () => {
    window.open(generateWhatsAppUrl(), "_blank");
  };

  const fields: BookingFields = {
    name,
    phone,
    selectedBike,
    customBike,
    selectedService,
    customService,
    preferredDate,
    preferredTime,
    notes,
  };

  const handleVoiceUpdate = (patch: Partial<BookingFields>) => {
    if (patch.name !== undefined) setName(patch.name);
    if (patch.phone !== undefined) setPhone(patch.phone);
    if (patch.selectedBike !== undefined) setSelectedBike(patch.selectedBike);
    if (patch.customBike !== undefined) setCustomBike(patch.customBike);
    if (patch.selectedService !== undefined) setSelectedService(patch.selectedService);
    if (patch.customService !== undefined) setCustomService(patch.customService);
    if (patch.preferredDate !== undefined) setPreferredDate(patch.preferredDate);
    if (patch.preferredTime !== undefined) setPreferredTime(patch.preferredTime);
    if (patch.notes !== undefined) setNotes(patch.notes);
  };

  const inputBaseClass =
    "w-full bg-[#060909] border border-[#14A89C]/28 focus:border-[#22C9BC] rounded-xl pl-10 pr-3 py-2.5 text-sm text-white placeholder-[#5E8380] focus:outline-none focus:ring-2 focus:ring-[#14A89C]/20 transition-all font-sans";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#030505]/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#0C1212] border border-[#14A89C]/50 rounded-2xl shadow-[0_0_60px_rgba(20,168,156,0.18)] p-5 sm:p-8 my-6 text-white">
        {/* Top subtle logo teal accent */}
        <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-[#22C9BC] to-transparent" />

        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 sm:top-5 sm:right-5 text-[#8AA6A4] hover:text-white p-2 rounded-lg bg-[#060909] border border-[#14A89C]/20 hover:border-[#22C9BC]/60 transition-colors cursor-pointer"
          aria-label="Close booking modal"
        >
          <X size={18} />
        </button>

        {!isSubmitted ? (
          <>
            {/* Header */}
            <div className="mb-5 border-b border-[#14A89C]/18 pb-4 pr-10">
              <div className="flex items-center gap-2 text-[11px] font-mono text-[#22C9BC] uppercase tracking-widest mb-1.5">
                <span className="w-2 h-2 rounded-full bg-[#14A89C] animate-ping" />
                <span>AMG APPOINTMENT PORTAL // SECURE DISPATCH</span>
              </div>
              <h3 className="font-heading font-black text-2xl sm:text-3xl uppercase tracking-tight text-white leading-tight">
                BOOK YOUR{" "}
                <span className="text-[#14A89C]">SERVICE APPOINTMENT</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#8AA6A4] font-mono mt-1">
                Fill the quick form below — or tap Voice AI to book by speaking in English, தமிழ், or हिन्दी.
              </p>
            </div>

            {/* Mode Switcher Tabs: Quick Form vs AI Voice Booking */}
            <div className="grid grid-cols-2 gap-2 p-1.5 bg-[#060909] border border-[#14A89C]/25 rounded-xl mb-5">
              <button
                type="button"
                onClick={() => {
                  try {
                    window.speechSynthesis?.cancel();
                  } catch {
                    // ignore
                  }
                  setMode("form");
                }}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-heading font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  mode === "form"
                    ? "bg-[#14A89C] text-[#060909] shadow-[0_0_16px_rgba(20,168,156,0.4)]"
                    : "text-[#C9DCDC] hover:text-white hover:bg-[#121A1A]"
                }`}
              >
                <ClipboardList size={15} />
                <span>Quick Form</span>
              </button>

              <button
                type="button"
                onClick={() => setMode("voice")}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-heading font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  mode === "voice"
                    ? "bg-[#14A89C] text-[#060909] shadow-[0_0_16px_rgba(20,168,156,0.45)]"
                    : "text-[#22C9BC] hover:text-white hover:bg-[#14A89C]/12 border border-[#14A89C]/25"
                }`}
              >
                <Mic size={15} />
                <span>Voice AI Booking</span>
              </button>
            </div>

            {mode === "voice" ? (
              <VoiceBookingAssistant
                fields={fields}
                onUpdateFields={handleVoiceUpdate}
                onConfirm={triggerConfirm}
                onWhatsApp={handleWhatsAppRedirect}
              />
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Rider Name */}
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-[#C9DCDC] mb-1">
                      Rider Full Name *
                    </label>
                    <div className="relative">
                      <User
                        size={15}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#14A89C]"
                      />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Karthik Raja"
                        className={inputBaseClass}
                      />
                    </div>
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-[#C9DCDC] mb-1">
                      Phone / WhatsApp Number *
                    </label>
                    <div className="relative">
                      <Phone
                        size={15}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#14A89C]"
                      />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 09944795620"
                        className={inputBaseClass}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Motorcycle Model */}
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-[#C9DCDC] mb-1">
                      Motorcycle Model *
                    </label>
                    <div className="relative">
                      <Bike
                        size={15}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#14A89C] pointer-events-none"
                      />
                      <select
                        value={selectedBike}
                        onChange={(e) => setSelectedBike(e.target.value)}
                        className={`${inputBaseClass} pr-8 truncate`}
                      >
                        {BIKES.map((b) => (
                          <option key={b.id} value={b.name} className="bg-[#0C1212] text-white">
                            {b.name}
                          </option>
                        ))}
                        <option value="Other Two Wheeler" className="bg-[#0C1212] text-white">
                          Other Two Wheeler
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* Requested Service */}
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-[#C9DCDC] mb-1">
                      Requested Service *
                    </label>
                    <div className="relative">
                      <Wrench
                        size={15}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#14A89C] pointer-events-none"
                      />
                      <select
                        value={selectedService}
                        onChange={(e) => setSelectedService(e.target.value)}
                        className={`${inputBaseClass} pr-8 truncate`}
                      >
                        <option
                          value="Complete 9-Point Full Bike Service"
                          className="bg-[#0C1212] text-white"
                        >
                          Full 9-Point Bike Service
                        </option>
                        {FULL_SERVICES.map((s) => (
                          <option key={s.id} value={s.title} className="bg-[#0C1212] text-white">
                            {s.step}. {s.title}
                          </option>
                        ))}
                        <option
                          value="AMG Dyno Power Tune & ECU Diagnostics"
                          className="bg-[#0C1212] text-white"
                        >
                          Dyno Tune &amp; ECU Diagnostics
                        </option>
                        <option value="OTHER" className="bg-[#0C1212] text-[#22C9BC]">
                          Other (Enter Custom Service)
                        </option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Conditional Custom Bike Text Box */}
                {isOtherBike && (
                  <div className="bg-[#14A89C]/8 border border-[#14A89C]/35 rounded-xl p-3.5 transition-all">
                    <label className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#22C9BC] mb-1.5">
                      <PenLine size={13} />
                      <span>Enter Your Bike / Scooter Model *</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={customBike}
                      onChange={(e) => setCustomBike(e.target.value)}
                      placeholder="e.g. Royal Enfield Classic 350, Honda Activa 6G..."
                      className="w-full bg-[#060909] border border-[#14A89C]/35 focus:border-[#22C9BC] rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-[#5E8380] focus:outline-none focus:ring-2 focus:ring-[#14A89C]/25 font-sans"
                    />
                  </div>
                )}

                {/* Conditional Custom Service Text Box */}
                {isOtherService && (
                  <div className="bg-[#14A89C]/8 border border-[#14A89C]/40 rounded-xl p-3.5 transition-all">
                    <label className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#22C9BC] mb-1.5">
                      <PenLine size={13} />
                      <span>Describe Your Custom Service Needed *</span>
                    </label>
                    <textarea
                      rows={2}
                      required
                      value={customService}
                      onChange={(e) => setCustomService(e.target.value)}
                      placeholder="Tell us in your own words (e.g. fork oil leak repair, clutch plate replacement, wiring check, custom exhaust fitment...)"
                      className="w-full bg-[#060909] border border-[#14A89C]/35 focus:border-[#22C9BC] rounded-lg p-3 text-sm text-white placeholder-[#5E8380] focus:outline-none focus:ring-2 focus:ring-[#14A89C]/25 font-sans"
                    />
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Preferred Date */}
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-[#C9DCDC] mb-1">
                      Preferred Date *
                    </label>
                    <div className="relative">
                      <Calendar
                        size={15}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#14A89C] pointer-events-none"
                      />
                      <input
                        type="date"
                        required
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        min={new Date().toISOString().split("T")[0]}
                        className={`${inputBaseClass} [color-scheme:dark]`}
                      />
                    </div>
                  </div>

                  {/* Preferred Slot */}
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-[#C9DCDC] mb-1">
                      Preferred Slot *
                    </label>
                    <div className="relative">
                      <Clock
                        size={15}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#14A89C] pointer-events-none"
                      />
                      <select
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className={`${inputBaseClass} pr-8 truncate`}
                      >
                        <option className="bg-[#0C1212]" value="08:30 AM - 10:30 AM">
                          08:30 AM – 10:30 AM (Early)
                        </option>
                        <option className="bg-[#0C1212]" value="10:30 AM - 01:00 PM">
                          10:30 AM – 01:00 PM (Morning)
                        </option>
                        <option className="bg-[#0C1212]" value="02:00 PM - 04:30 PM">
                          02:00 PM – 04:30 PM (Afternoon)
                        </option>
                        <option className="bg-[#0C1212]" value="04:30 PM - 07:30 PM">
                          04:30 PM – 07:30 PM (Evening)
                        </option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Optional Notes */}
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-[#C9DCDC] mb-1">
                    Specific Rider Complaints / Notes (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Brake squeal, chain slack, hard cold starts, radiator boiling..."
                    className="w-full bg-[#060909] border border-[#14A89C]/28 focus:border-[#22C9BC] rounded-xl p-3 text-sm text-white placeholder-[#5E8380] focus:outline-none focus:ring-2 focus:ring-[#14A89C]/20 transition-all font-sans"
                  />
                </div>

                {/* Action Buttons */}
                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-3.5 rounded-xl bg-[#14A89C] hover:bg-[#22C9BC] text-[#060909] font-heading font-black text-xs sm:text-sm uppercase tracking-wider hover:shadow-[0_0_24px_rgba(34,201,188,0.55)] transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Send size={15} />
                    <span>CONFIRM &amp; GET DIGITAL PASS</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppRedirect}
                    className="flex-1 py-3.5 rounded-xl bg-[#060909] border border-[#14A89C] text-[#22C9BC] hover:bg-[#14A89C]/15 hover:text-white font-heading font-black text-xs sm:text-sm uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <MessageSquare size={16} />
                    <span>BOOK VIA WHATSAPP</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#8AA6A4] pt-2.5 border-t border-[#14A89C]/15">
                  <span className="flex items-center gap-1.5 text-[#22C9BC]">
                    <ShieldCheck size={14} />
                    <span>100% GUEST BOOKING — NO SIGNUP</span>
                  </span>
                  <span>CALL: {GARAGE_INFO.phone}</span>
                </div>
              </form>
            )}
          </>
        ) : (
          /* Confirmation Digital Pass */
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full bg-[#14A89C]/20 border border-[#22C9BC] flex items-center justify-center text-[#22C9BC] mx-auto mb-4">
              <CheckCircle size={32} />
            </div>

            <span className="text-xs font-mono uppercase tracking-widest text-[#22C9BC]">
              REQUEST LOGGED ON AMG TELEMETRY BOARD
            </span>
            <h3 className="font-heading font-black text-3xl text-white uppercase mt-1 mb-2">
              APPOINTMENT <span className="text-[#14A89C]">SCHEDULED</span>
            </h3>

            <div className="my-6 bg-[#060909] border border-[#14A89C]/45 rounded-xl p-5 text-left font-mono">
              <div className="flex justify-between items-center border-b border-[#14A89C]/18 pb-3 mb-3">
                <span className="text-[#8AA6A4] text-xs">PASS CODE:</span>
                <span className="text-[#22C9BC] font-bold text-lg font-heading">
                  {confirmationCode}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-[#8AA6A4] block">RIDER:</span>
                  <span className="text-white font-bold">{name || "Rider"}</span>
                </div>
                <div>
                  <span className="text-[#8AA6A4] block">VEHICLE:</span>
                  <span className="text-white font-bold">{resolvedBike}</span>
                </div>
                <div>
                  <span className="text-[#8AA6A4] block">DATE:</span>
                  <span className="text-white font-bold">{preferredDate}</span>
                </div>
                <div>
                  <span className="text-[#8AA6A4] block">SLOT:</span>
                  <span className="text-white font-bold">{preferredTime}</span>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-[#14A89C]/18 text-xs">
                <span className="text-[#8AA6A4] block">SERVICE:</span>
                <span className="text-[#22C9BC] font-bold">{resolvedService}</span>
              </div>
            </div>

            <p className="text-xs text-[#C9DCDC]/85 font-sans max-w-md mx-auto mb-6">
              Our garage team at {GARAGE_INFO.address} will contact you at{" "}
              <span className="text-white font-semibold">{phone}</span> to confirm your bay slot.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleWhatsAppRedirect}
                className="flex-1 py-3 rounded-xl bg-[#14A89C] hover:bg-[#22C9BC] text-[#060909] font-heading font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageSquare size={16} />
                <span>SEND ON WHATSAPP</span>
              </button>

              <button
                onClick={handleClose}
                className="flex-1 py-3 rounded-xl bg-[#060909] border border-[#14A89C]/35 hover:border-[#22C9BC] text-white font-heading font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                CLOSE WINDOW
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
