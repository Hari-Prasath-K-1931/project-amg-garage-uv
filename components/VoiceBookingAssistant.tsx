"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { BIKES, FULL_SERVICES } from "@/data/carData";
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  RotateCcw,
  Send,
  SkipForward,
  CheckCircle2,
  Sparkles,
  MessageSquare,
  Globe,
  RefreshCw,
} from "lucide-react";

export type VoiceLang = "en-IN" | "ta-IN";

export interface BookingFields {
  name: string;
  phone: string;
  selectedBike: string;
  customBike: string;
  selectedService: string;
  customService: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
}

interface VoiceBookingAssistantProps {
  fields: BookingFields;
  onUpdateFields: (patch: Partial<BookingFields>) => void;
  onConfirm: () => void;
  onWhatsApp: () => void;
}

type StepKey =
  | "name"
  | "phone"
  | "bike"
  | "service"
  | "date"
  | "slot"
  | "notes"
  | "done";

const STEP_ORDER: StepKey[] = [
  "name",
  "phone",
  "bike",
  "service",
  "date",
  "slot",
  "notes",
  "done",
];

const TIME_SLOTS = [
  "08:30 AM - 10:30 AM",
  "10:30 AM - 01:00 PM",
  "02:00 PM - 04:30 PM",
  "04:30 PM - 07:30 PM",
];

interface LangPack {
  label: string;
  native: string;
  welcome: string;
  prompts: Record<StepKey, string>;
  placeholders: Record<Exclude<StepKey, "done">, string>;
  quickOptions: Partial<Record<StepKey, string[]>>;
  listeningLabel: string;
  speakingLabel: string;
  tapToSpeak: string;
  skipLabel: string;
  replayLabel: string;
  restartLabel: string;
  confirmBtn: string;
  whatsappBtn: string;
  noSpeechHint: string;
  capturedLabel: string;
}

const TAMIL_VOICE_UNAVAILABLE =
  "இந்தச் சாதனத்தில் தமிழ் குரல் இல்லை. சாதனத்தின் text-to-speech அமைப்புகளில் Tamil voice-ஐ நிறுவி மீண்டும் முயற்சிக்கவும்.";

function findSpeechVoice(
  voices: SpeechSynthesisVoice[],
  targetLang: VoiceLang
): SpeechSynthesisVoice | undefined {
  const normalizedLang = targetLang.toLowerCase();
  const languagePrefix = normalizedLang.split("-")[0];
  return (
    voices.find((voice) => voice.lang.toLowerCase() === normalizedLang) ??
    voices.find(
      (voice) => voice.lang.toLowerCase().split(/[-_]/)[0] === languagePrefix
    )
  );
}

function waitForSpeechVoice(
  synthesis: SpeechSynthesis,
  targetLang: VoiceLang
): Promise<SpeechSynthesisVoice[]> {
  const voices = synthesis.getVoices();
  if (findSpeechVoice(voices, targetLang)) return Promise.resolve(voices);

  return new Promise((resolve) => {
    let timeoutId: number;
    let resolved = false;
    const finish = () => {
      if (resolved) return;
      resolved = true;
      window.clearTimeout(timeoutId);
      synthesis.removeEventListener("voiceschanged", handleVoicesChanged);
      resolve(synthesis.getVoices());
    };
    const handleVoicesChanged = () => {
      if (findSpeechVoice(synthesis.getVoices(), targetLang)) finish();
    };

    timeoutId = window.setTimeout(finish, 1000);
    synthesis.addEventListener("voiceschanged", handleVoicesChanged);
    handleVoicesChanged();
  });
}

const LANG_PACKS: Record<VoiceLang, LangPack> = {
  "en-IN": {
    label: "English",
    native: "English",
    welcome: "Hi! I am the AMG Voice Assistant. I will help you book your bike service in seconds.",
    prompts: {
      name: "First, may I know your full name?",
      phone: "Thank you! Please tell me your 10-digit phone or WhatsApp number.",
      bike: "Which bike or scooter would you like to service? You can say R15, Duke, XPulse, NTorq, Splendor, or any other model.",
      service: "What service do you need? Say Full 9-Point Service, Oil Change, Brake Check, Chain Clean, or describe your own service.",
      date: "Which date works best for you? You can say today, tomorrow, or a date.",
      slot: "Which time slot do you prefer? Early morning, morning, afternoon, or evening?",
      notes: "Any specific complaint like brake noise, overheating, or chain slack? Or say none to skip.",
      done: "Your appointment details are ready! Please review them below and tap Confirm to get your digital pass, or send directly on WhatsApp.",
    },
    placeholders: {
      name: "Speak or type your name...",
      phone: "Speak or type phone number...",
      bike: "e.g. Yamaha R15 V4 or Royal Enfield...",
      service: "e.g. Full service or custom repair...",
      date: "e.g. Tomorrow or 2027-01-05...",
      slot: "Morning / Afternoon / Evening...",
      notes: "Any issue or type none...",
    },
    quickOptions: {
      bike: ["Yamaha R15 V4", "KTM Duke", "Hero XPulse", "TVS NTorq", "Hero Splendor"],
      service: ["Full 9-Point Service", "Engine Oil Change", "Brake Pads Check", "Chain & Sprocket"],
      date: ["Today", "Tomorrow", "Day After Tomorrow"],
      slot: ["Early Morning", "Morning", "Afternoon", "Evening"],
      notes: ["None"],
    },
    listeningLabel: "Listening... speak clearly",
    speakingLabel: "AMG AI is speaking...",
    tapToSpeak: "Tap Mic to Speak",
    skipLabel: "Skip",
    replayLabel: "Replay",
    restartLabel: "Restart",
    confirmBtn: "Confirm & Get Pass",
    whatsappBtn: "Send on WhatsApp",
    noSpeechHint: "Voice mic is unavailable on this browser — you can type or tap the quick buttons below.",
    capturedLabel: "Updated",
  },
  "ta-IN": {
    label: "Tamil",
    native: "தமிழ்",
    welcome: "வணக்கம்! நான் AMG குரல் உதவியாளர். உங்கள் பைக் சர்வீஸ் அப்பாயிண்ட்மெண்டை எளிதாக பதிவு செய்கிறேன்.",
    prompts: {
      name: "முதலில், உங்கள் முழுப் பெயரை சொல்லுங்கள்?",
      phone: "நன்றி! உங்கள் 10 இலக்க மொபைல் அல்லது வாட்ஸ்அப் எண்ணை சொல்லுங்கள்.",
      bike: "எந்த பைக் அல்லது ஸ்கூட்டர் சர்வீஸ் செய்ய வேண்டும்? உதாரணமாக R15, Duke, XPulse, NTorq, Splendor அல்லது வேறு மாடல் சொல்லுங்கள்.",
      service: "என்ன சர்வீஸ் தேவை? முழு 9-பாயிண்ட் சர்வீஸ், ஆயில் மாற்றம், பிரேக் செக், செயின் கிளீன் அல்லது உங்கள் தேவையைச் சொல்லுங்கள்.",
      date: "எந்த தேதி உங்களுக்கு வசதியாக இருக்கும்? இன்று, நாளை அல்லது நாளை மறுநாள் என்று சொல்லலாம்.",
      slot: "எந்த நேரம் சிறந்தது? அதிகாலை, காலை, மதியம் அல்லது மாலை?",
      notes: "பிரேக் சத்தம், ஹீட்டிங் போன்ற ஏதேனும் பிரச்சனை உள்ளதா? இல்லையென்றால் 'இல்லை' என்று சொல்லுங்கள்.",
      done: "உங்கள் பதிவு விவரங்கள் தயாராக உள்ளன! கீழே சரிபார்த்து கன்ஃபர்ம் செய்யுங்கள் அல்லது வாட்ஸ்அப்பில் அனுப்புங்கள்.",
    },
    placeholders: {
      name: "பெயரைப் பேசவும் அல்லது தட்டச்சு செய்யவும்...",
      phone: "மொபைல் எண்ணைச் சொல்லுங்கள்...",
      bike: "எ.கா. R15, Duke அல்லது வேறு பைக்...",
      service: "முழு சர்வீஸ் அல்லது வேறு தேவை...",
      date: "இன்று / நாளை...",
      slot: "காலை / மதியம் / மாலை...",
      notes: "பிரச்சனை அல்லது 'இல்லை'...",
    },
    quickOptions: {
      bike: ["Yamaha R15 V4", "KTM Duke", "Hero XPulse", "TVS NTorq", "Hero Splendor"],
      service: ["முழு 9-பாயிண்ட் சர்வீஸ்", "ஆயில் மாற்றம்", "பிரேக் செக்", "செயின் கிளீன்"],
      date: ["இன்று", "நாளை", "நாளை மறுநாள்"],
      slot: ["அதிகாலை", "காலை", "மதியம்", "மாலை"],
      notes: ["இல்லை"],
    },
    listeningLabel: "கேட்டுக் கொண்டிருக்கிறேன்... பேசுங்கள்",
    speakingLabel: "AMG AI பேசுகிறது...",
    tapToSpeak: "பேச மைக்கை அழுத்தவும்",
    skipLabel: "தவிர்க்க",
    replayLabel: "மீண்டும் கேள்",
    restartLabel: "புதிதாக",
    confirmBtn: "உறுதி செய்து பாஸ் பெறுக",
    whatsappBtn: "வாட்ஸ்அப்பில் அனுப்பு",
    noSpeechHint: "இந்த பிரவுசரில் மைக் ஆதரவு இல்லை — கீழே உள்ள பட்டன்கள் அல்லது தட்டச்சு மூலம் பதிவு செய்யலாம்.",
    capturedLabel: "சேர்க்கப்பட்டது",
  },
};

interface ChatMsg {
  id: number;
  role: "ai" | "user";
  text: string;
}

function addDaysISO(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

function parseBikeAnswer(raw: string): { selectedBike: string; customBike: string } {
  const t = raw.toLowerCase();
  if (/(r\s*15|r15|yamaha|ஆர்\s*15|யமஹா)/i.test(t)) {
    return { selectedBike: "Yamaha R15 V4", customBike: "" };
  }
  if (/(duke|ktm|டியூக்|கேடிஎம்)/i.test(t)) {
    return { selectedBike: "KTM Duke 200 / 390", customBike: "" };
  }
  if (/(xpulse|x-pulse|pulse|எக்ஸ்பல்ஸ்)/i.test(t)) {
    return { selectedBike: "Hero XPulse 200 4V", customBike: "" };
  }
  if (/(ntorq|n\s*torq|tvs|என்டார்க்|டிவிஎஸ்)/i.test(t)) {
    return { selectedBike: "TVS NTorq 125", customBike: "" };
  }
  if (/(splendor|splender|ஸ்ப்ளெண்டர்|ஸ்பிளெண்டர்)/i.test(t)) {
    return { selectedBike: "Hero Splendor Plus", customBike: "" };
  }
  const exact = BIKES.find((b) => b.name.toLowerCase() === t.trim());
  if (exact) return { selectedBike: exact.name, customBike: "" };
  return { selectedBike: "Other Two Wheeler", customBike: raw.trim() };
}

function parseServiceAnswer(raw: string): {
  selectedService: string;
  customService: string;
} {
  const t = raw.toLowerCase();
  if (/(full|complete|9[\s-]*point|all|முழு|பாயிண்ட்|9)/i.test(t)) {
    return {
      selectedService: "Complete 9-Point Full Bike Service",
      customService: "",
    };
  }
  if (/(dyno|ecu|tune|tuning|டைனோ)/i.test(t)) {
    return {
      selectedService: "AMG Dyno Power Tune & ECU Diagnostics",
      customService: "",
    };
  }
  if (/(oil|ஆயில்|எண்ணெய்)/i.test(t)) {
    return { selectedService: FULL_SERVICES[0].title, customService: "" };
  }
  if (/(air\s*filter|filter|பில்டர்|ஃபில்டர்)/i.test(t)) {
    return { selectedService: FULL_SERVICES[1].title, customService: "" };
  }
  if (/(coolant|radiator|கூலண்ட்|ரேடியேட்டர்)/i.test(t)) {
    return { selectedService: FULL_SERVICES[2].title, customService: "" };
  }
  if (/(wheel|axle|வீல்|ஆக்சில்)/i.test(t)) {
    return { selectedService: FULL_SERVICES[3].title, customService: "" };
  }
  if (/(caliper|காலிபர்)/i.test(t)) {
    return { selectedService: FULL_SERVICES[5].title, customService: "" };
  }
  if (/(brake|பிரேக்)/i.test(t)) {
    return { selectedService: FULL_SERVICES[4].title, customService: "" };
  }
  if (/(chain|sprocket|செயின்)/i.test(t)) {
    return { selectedService: FULL_SERVICES[6].title, customService: "" };
  }
  if (/(battery|பேட்டரி)/i.test(t)) {
    return { selectedService: FULL_SERVICES[7].title, customService: "" };
  }
  if (/(clutch|spark|lever|கிளட்ச்|ஸ்பார்க்)/i.test(t)) {
    return { selectedService: FULL_SERVICES[8].title, customService: "" };
  }
  return { selectedService: "OTHER", customService: raw.trim() };
}

function parseDateAnswer(raw: string): string {
  const t = raw.toLowerCase();
  if (/(day\s*after|நாளை\s*மறுநாள்)/i.test(t)) return addDaysISO(2);
  if (/(tomorrow|நாளை)/i.test(t)) return addDaysISO(1);
  if (/(today|இன்று)/i.test(t)) return addDaysISO(0);
  const iso = t.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (iso) {
    return `${iso[1]}-${iso[2].padStart(2, "0")}-${iso[3].padStart(2, "0")}`;
  }
  const dmy = t.match(/(\d{1,2})[\/\-](\d{1,2})(?:[\/\-](\d{2,4}))?/);
  if (dmy) {
    const yr = dmy[3] ? (dmy[3].length === 2 ? `20${dmy[3]}` : dmy[3]) : String(new Date().getFullYear());
    return `${yr}-${dmy[2].padStart(2, "0")}-${dmy[1].padStart(2, "0")}`;
  }
  return addDaysISO(1);
}

function parseSlotAnswer(raw: string): string {
  const t = raw.toLowerCase();
  if (/(early|8:30|8\.30|அதிகாலை)/i.test(t)) return TIME_SLOTS[0];
  if (/(afternoon|noon|2|மதியம்)/i.test(t)) return TIME_SLOTS[2];
  if (/(evening|4:30|5|6|மாலை)/i.test(t)) return TIME_SLOTS[3];
  if (/(morning|10|11|காலை)/i.test(t)) return TIME_SLOTS[1];
  return TIME_SLOTS[1];
}

export default function VoiceBookingAssistant({
  fields,
  onUpdateFields,
  onConfirm,
  onWhatsApp,
}: VoiceBookingAssistantProps) {
  const [lang, setLang] = useState<VoiceLang>("en-IN");
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [speechSupported, setSpeechSupported] = useState<boolean>(true);
  const [speechError, setSpeechError] = useState<string | null>(null);
  const [interimText, setInterimText] = useState<string>("");
  const [manualInput, setManualInput] = useState<string>("");
  const [messages, setMessages] = useState<ChatMsg[]>([]);

  const msgIdRef = useRef(1);
  const recognitionRef = useRef<any>(null);
  const speechRequestRef = useRef(0);
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const mountedRef = useRef(true);
  const stepIdxRef = useRef(0);
  const langRef = useRef<VoiceLang>("en-IN");
  const isMutedRef = useRef(false);

  stepIdxRef.current = stepIdx;
  langRef.current = lang;
  isMutedRef.current = isMuted;

  const pack = LANG_PACKS[lang];
  const currentStep: StepKey = STEP_ORDER[stepIdx] || "done";

  // Check Web Speech API support on mount
  useEffect(() => {
    mountedRef.current = true;
    const SR =
      typeof window !== "undefined"
        ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
        : null;
    if (!SR) {
      setSpeechSupported(false);
    }
    return () => {
      mountedRef.current = false;
      speechRequestRef.current += 1;
      try {
        window.speechSynthesis?.cancel();
        recognitionRef.current?.abort?.();
      } catch {
        // ignore cleanup errors
      }
    };
  }, []);

  // Auto-scroll chat feed
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, interimText]);

  const stopSpeech = useCallback(() => {
    speechRequestRef.current += 1;
    try {
      window.speechSynthesis?.cancel();
    } catch {
      // ignore
    }
    if (mountedRef.current) setIsSpeaking(false);
  }, []);

  const stopListening = useCallback(() => {
    try {
      recognitionRef.current?.stop?.();
    } catch {
      // ignore
    }
    if (mountedRef.current) {
      setIsListening(false);
      setInterimText("");
    }
  }, []);

  const pushMsg = useCallback((role: "ai" | "user", text: string) => {
    setMessages((prev) => [
      ...prev,
      { id: msgIdRef.current++, role, text },
    ]);
  }, []);

  const speakText = useCallback(
    async (text: string, targetLang: VoiceLang, onEnd?: () => void) => {
      if (typeof window === "undefined" || isMutedRef.current) {
        onEnd?.();
        return;
      }
      if (!("speechSynthesis" in window)) {
        if (mountedRef.current) {
          setSpeechError("Speech audio is not available in this browser.");
        }
        onEnd?.();
        return;
      }

      const requestId = ++speechRequestRef.current;
      const synthesis = window.speechSynthesis;
      synthesis.cancel();
      setSpeechError(null);

      try {
        const voices =
          targetLang === "ta-IN"
            ? await waitForSpeechVoice(synthesis, targetLang)
            : synthesis.getVoices();
        if (
          !mountedRef.current ||
          requestId !== speechRequestRef.current ||
          isMutedRef.current
        ) {
          return;
        }

        const voice = findSpeechVoice(voices, targetLang);
        if (targetLang === "ta-IN" && !voice) {
          setIsSpeaking(false);
          setSpeechError(TAMIL_VOICE_UNAVAILABLE);
          onEnd?.();
          return;
        }

        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = targetLang;
        utter.rate = 0.98;
        utter.pitch = 1.0;
        if (voice) utter.voice = voice;

        utter.onstart = () => {
          if (mountedRef.current && requestId === speechRequestRef.current) {
            setIsSpeaking(true);
          }
        };
        utter.onend = () => {
          if (mountedRef.current && requestId === speechRequestRef.current) {
            setIsSpeaking(false);
          }
          onEnd?.();
        };
        utter.onerror = () => {
          if (mountedRef.current && requestId === speechRequestRef.current) {
            setIsSpeaking(false);
            setSpeechError("Audio playback failed. Check your device's speech settings and tap Replay.");
          }
          onEnd?.();
        };

        synthesis.speak(utter);
      } catch {
        if (mountedRef.current && requestId === speechRequestRef.current) {
          setIsSpeaking(false);
          setSpeechError("Audio playback failed. Check your device's speech settings and tap Replay.");
        }
        onEnd?.();
      }
    },
    []
  );

  // Process a spoken/typed answer for the current step and advance
  const handleAnswer = useCallback(
    (rawAnswer: string) => {
      const answer = rawAnswer.trim();
      if (!answer) return;

      stopListening();
      stopSpeech();

      const idx = stepIdxRef.current;
      const step = STEP_ORDER[idx];
      if (!step || step === "done") return;

      pushMsg("user", answer);

      if (step === "name") {
        onUpdateFields({ name: answer });
      } else if (step === "phone") {
        const digits = answer.replace(/\D/g, "");
        onUpdateFields({ phone: digits.length >= 6 ? digits.slice(-10) : answer });
      } else if (step === "bike") {
        const parsed = parseBikeAnswer(answer);
        onUpdateFields(parsed);
      } else if (step === "service") {
        const parsed = parseServiceAnswer(answer);
        onUpdateFields(parsed);
      } else if (step === "date") {
        onUpdateFields({ preferredDate: parseDateAnswer(answer) });
      } else if (step === "slot") {
        onUpdateFields({ preferredTime: parseSlotAnswer(answer) });
      } else if (step === "notes") {
        const isNone = /^(none|no|nothing|skip|nil|இல்லை|வேண்டாம்)$/i.test(
          answer
        );
        onUpdateFields({ notes: isNone ? "" : answer });
      }

      const nextIdx = Math.min(idx + 1, STEP_ORDER.length - 1);
      setStepIdx(nextIdx);
      const nextStep = STEP_ORDER[nextIdx];
      const nextPrompt = LANG_PACKS[langRef.current].prompts[nextStep];
      pushMsg("ai", nextPrompt);
      speakText(nextPrompt, langRef.current);
      setManualInput("");
      setInterimText("");
    },
    [onUpdateFields, pushMsg, speakText, stopListening, stopSpeech]
  );

  const startListening = useCallback(() => {
    const SR =
      typeof window !== "undefined"
        ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
        : null;
    if (!SR) {
      setSpeechSupported(false);
      return;
    }

    stopSpeech();

    try {
      recognitionRef.current?.abort?.();
    } catch {
      // ignore
    }

    const recognition = new SR();
    recognition.lang = langRef.current;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    recognition.continuous = false;

    let finalTranscript = "";

    recognition.onstart = () => {
      if (mountedRef.current) {
        setIsListening(true);
        setInterimText("");
      }
    };

    recognition.onresult = (event: any) => {
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const chunk = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += chunk;
        } else {
          interim += chunk;
        }
      }
      if (mountedRef.current) {
        setInterimText((finalTranscript + " " + interim).trim());
      }
    };

    recognition.onerror = () => {
      if (mountedRef.current) {
        setIsListening(false);
        setInterimText("");
      }
    };

    recognition.onend = () => {
      if (mountedRef.current) {
        setIsListening(false);
      }
      if (finalTranscript.trim()) {
        handleAnswer(finalTranscript.trim());
      }
    };

    recognitionRef.current = recognition;
    try {
      recognition.start();
    } catch {
      setIsListening(false);
    }
  }, [handleAnswer, stopSpeech]);

  // Greet on mount
  const initializedRef = useRef(false);
  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;
    const lp = LANG_PACKS[lang];
    const opening = `${lp.welcome} ${lp.prompts.name}`;
    pushMsg("ai", lp.welcome);
    pushMsg("ai", lp.prompts.name);
    speakText(opening, lang);
  }, [lang, pushMsg, speakText]);

  const switchLanguage = (newLang: VoiceLang) => {
    if (newLang === lang) return;
    stopListening();
    stopSpeech();
    setLang(newLang);
    const lp = LANG_PACKS[newLang];
    const q = lp.prompts[STEP_ORDER[stepIdx]];
    pushMsg("ai", q);
    speakText(q, newLang);
  };

  const handleRestart = () => {
    stopListening();
    stopSpeech();
    setStepIdx(0);
    setMessages([]);
    const lp = LANG_PACKS[lang];
    setTimeout(() => {
      pushMsg("ai", lp.welcome);
      pushMsg("ai", lp.prompts.name);
      speakText(`${lp.welcome} ${lp.prompts.name}`, lang);
    }, 60);
  };

  const handleSkip = () => {
    stopListening();
    stopSpeech();
    const nextIdx = Math.min(stepIdx + 1, STEP_ORDER.length - 1);
    setStepIdx(nextIdx);
    const nextStep = STEP_ORDER[nextIdx];
    const q = pack.prompts[nextStep];
    pushMsg("ai", q);
    speakText(q, lang);
  };

  const progressPct = Math.round(
    (stepIdx / (STEP_ORDER.length - 1)) * 100
  );

  const displayedService =
    fields.selectedService === "OTHER"
      ? fields.customService || "Custom Service"
      : fields.selectedService;

  const displayedBike =
    fields.selectedBike === "Other Two Wheeler"
      ? fields.customBike || "Other Two Wheeler"
      : fields.selectedBike;

  return (
    <div className="flex flex-col gap-4">
      {/* Top Bar: Language Switcher + Audio Mute + Restart */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#060909] border border-[#14A89C]/25 rounded-xl p-2.5">
        <div className="flex items-center gap-1.5">
          <Globe size={14} className="text-[#22C9BC] ml-1 mr-1" />
          {(["en-IN", "ta-IN"] as VoiceLang[]).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => switchLanguage(code)}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                lang === code
                  ? "bg-[#14A89C] text-[#060909] shadow-[0_0_12px_rgba(20,168,156,0.45)]"
                  : "bg-[#0E1414] text-[#C9DCDC] hover:text-white border border-[#14A89C]/20"
              }`}
            >
              {LANG_PACKS[code].native}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              const nextMuted = !isMuted;
              setIsMuted(nextMuted);
              if (nextMuted) stopSpeech();
            }}
            className="p-1.5 rounded-lg bg-[#0E1414] border border-[#14A89C]/25 text-[#C9DCDC] hover:text-[#22C9BC] transition-colors cursor-pointer"
            title={isMuted ? "Unmute Voice" : "Mute Voice"}
          >
            {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </button>

          <button
            type="button"
            onClick={() => speakText(pack.prompts[currentStep], lang)}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#0E1414] border border-[#14A89C]/25 text-[11px] font-mono text-[#C9DCDC] hover:text-[#22C9BC] transition-colors cursor-pointer"
          >
            <RefreshCw size={12} />
            <span className="hidden sm:inline">{pack.replayLabel}</span>
          </button>

          <button
            type="button"
            onClick={handleRestart}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#0E1414] border border-[#14A89C]/25 text-[11px] font-mono text-[#C9DCDC] hover:text-[#22C9BC] transition-colors cursor-pointer"
          >
            <RotateCcw size={12} />
            <span className="hidden sm:inline">{pack.restartLabel}</span>
          </button>
        </div>
      </div>

      {/* Progress Track */}
      <div className="w-full">
        <div className="flex justify-between text-[10px] font-mono text-[#8AA6A4] mb-1">
          <span className="flex items-center gap-1 text-[#22C9BC]">
            <Sparkles size={11} />
            <span>AI VOICE BOOKING PROGRESS</span>
          </span>
          <span>{progressPct}%</span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-[#060909] border border-[#14A89C]/20 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#0E7C73] via-[#14A89C] to-[#22C9BC] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Chat Conversation Feed */}
      <div className="h-44 overflow-y-auto bg-[#060909]/90 border border-[#14A89C]/25 rounded-xl p-3.5 flex flex-col gap-2.5">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-sans leading-relaxed ${
                m.role === "user"
                  ? "bg-[#14A89C] text-[#060909] font-semibold rounded-br-none"
                  : "bg-[#111919] text-[#E8F5F4] border border-[#14A89C]/25 rounded-bl-none"
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}

        {interimText && (
          <div className="flex justify-end">
            <div className="max-w-[85%] px-3.5 py-2 rounded-xl text-xs font-mono bg-[#14A89C]/25 text-[#22C9BC] border border-[#14A89C]/40 italic">
              {interimText}...
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Live Captured Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] font-mono">
        <div className="bg-[#060909] border border-[#14A89C]/20 rounded-lg px-2.5 py-1.5 truncate">
          <span className="text-[#8AA6A4] block text-[9px]">NAME</span>
          <span className="text-white">{fields.name || "—"}</span>
        </div>
        <div className="bg-[#060909] border border-[#14A89C]/20 rounded-lg px-2.5 py-1.5 truncate">
          <span className="text-[#8AA6A4] block text-[9px]">PHONE</span>
          <span className="text-white">{fields.phone || "—"}</span>
        </div>
        <div className="bg-[#060909] border border-[#14A89C]/20 rounded-lg px-2.5 py-1.5 truncate">
          <span className="text-[#8AA6A4] block text-[9px]">BIKE</span>
          <span className="text-[#22C9BC]">{displayedBike || "—"}</span>
        </div>
        <div className="bg-[#060909] border border-[#14A89C]/20 rounded-lg px-2.5 py-1.5 truncate">
          <span className="text-[#8AA6A4] block text-[9px]">SERVICE</span>
          <span className="text-[#22C9BC]">{displayedService || "—"}</span>
        </div>
        <div className="bg-[#060909] border border-[#14A89C]/20 rounded-lg px-2.5 py-1.5 truncate">
          <span className="text-[#8AA6A4] block text-[9px]">DATE</span>
          <span className="text-white">{fields.preferredDate || "—"}</span>
        </div>
        <div className="bg-[#060909] border border-[#14A89C]/20 rounded-lg px-2.5 py-1.5 truncate">
          <span className="text-[#8AA6A4] block text-[9px]">SLOT</span>
          <span className="text-white">{fields.preferredTime || "—"}</span>
        </div>
      </div>

      {/* Controls: Listening / Speaking or Done Actions */}
      {currentStep !== "done" ? (
        <div className="flex flex-col gap-3">
          {/* Quick tap chips for ease of use */}
          {pack.quickOptions[currentStep] && (
            <div className="flex flex-wrap gap-1.5">
              {pack.quickOptions[currentStep]!.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleAnswer(opt)}
                  className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-[#0E1414] border border-[#14A89C]/35 text-[#C9DCDC] hover:bg-[#14A89C] hover:text-[#060909] transition-all cursor-pointer"
                >
                  {opt}
                </button>
              ))}
            </div>
          )}

          {/* Central Mic Action + Waveform */}
          <div className="flex flex-col items-center gap-2 py-2">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={isListening ? stopListening : startListening}
                disabled={!speechSupported}
                className={`relative w-16 h-16 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                  isListening
                    ? "bg-[#22C9BC] text-[#060909] shadow-[0_0_32px_rgba(34,201,188,0.85)] scale-105"
                    : speechSupported
                    ? "bg-[#14A89C] hover:bg-[#22C9BC] text-[#060909] shadow-[0_0_22px_rgba(20,168,156,0.5)]"
                    : "bg-[#121A1A] text-[#8AA6A4] border border-[#14A89C]/20 cursor-not-allowed"
                }`}
                aria-label={isListening ? "Stop listening" : "Start speaking"}
              >
                {isListening && (
                  <span className="absolute inset-0 rounded-full border-2 border-[#22C9BC] animate-ping opacity-75" />
                )}
                {isListening ? <MicOff size={26} /> : <Mic size={26} />}
              </button>

              {(isListening || isSpeaking) && (
                <div className="flex items-center gap-1 h-8 px-2">
                  {[0, 0.12, 0.24, 0.1, 0.3, 0.18].map((delay, i) => (
                    <span
                      key={i}
                      className="w-1 h-7 rounded-full bg-[#22C9BC] voice-bar"
                      style={{ animationDelay: `${delay}s` }}
                    />
                  ))}
                </div>
              )}
            </div>

            <div
              aria-live="polite"
              role={speechError ? "alert" : "status"}
              className={`text-xs font-mono ${
                speechError ? "text-amber-300" : "text-[#22C9BC]"
              }`}
            >
              {speechError ?? (!speechSupported
                ? pack.noSpeechHint
                : isListening
                ? pack.listeningLabel
                : isSpeaking
                ? pack.speakingLabel
                : pack.tapToSpeak)}
            </div>
          </div>

          {/* Type fallback + Skip */}
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={manualInput}
              onChange={(e) => setManualInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAnswer(manualInput);
                }
              }}
              placeholder={pack.placeholders[currentStep]}
              className="flex-1 bg-[#060909] border border-[#14A89C]/35 focus:border-[#22C9BC] rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-[#5E8380] focus:outline-none focus:ring-2 focus:ring-[#14A89C]/25 transition-all"
            />
            <button
              type="button"
              onClick={() => handleAnswer(manualInput)}
              className="p-2.5 rounded-xl bg-[#14A89C] hover:bg-[#22C9BC] text-[#060909] transition-colors cursor-pointer"
              aria-label="Send answer"
            >
              <Send size={17} />
            </button>
            <button
              type="button"
              onClick={handleSkip}
              className="flex items-center gap-1 px-3 py-2.5 rounded-xl bg-[#0E1414] border border-[#14A89C]/25 text-xs font-mono text-[#C9DCDC] hover:text-white cursor-pointer"
            >
              <SkipForward size={14} />
              <span className="hidden sm:inline">{pack.skipLabel}</span>
            </button>
          </div>
        </div>
      ) : (
        /* Done Actions */
        <div className="flex flex-col sm:flex-row gap-3 pt-1">
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 py-3.5 rounded-xl bg-[#14A89C] hover:bg-[#22C9BC] text-[#060909] font-heading font-black text-xs sm:text-sm uppercase tracking-wider hover:shadow-[0_0_24px_rgba(34,201,188,0.55)] transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <CheckCircle2 size={17} />
            <span>{pack.confirmBtn}</span>
          </button>
          <button
            type="button"
            onClick={onWhatsApp}
            className="flex-1 py-3.5 rounded-xl bg-[#0E1414] border border-[#14A89C] text-[#22C9BC] hover:bg-[#14A89C]/15 hover:text-white font-heading font-black text-xs sm:text-sm uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <MessageSquare size={17} />
            <span>{pack.whatsappBtn}</span>
          </button>
        </div>
      )}
    </div>
  );
}
