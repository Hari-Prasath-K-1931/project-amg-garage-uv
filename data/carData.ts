export interface BikeServiceProfile {
  id: string;
  name: string;
  category: string;
  engineType: string;
  recommendedServiceInterval: string;
  sequenceFolder: string;
  totalFrames: number;
  framePrefix: string;
  frameExtension: string;
  servicePackageEstimate: string;
  turnaroundTime: string;
  intakeDiagnostics: {
    healthScore: string;
    engineOilStatus: string;
    brakePadWear: string;
    coolantCondition: string;
  };
  inspectionFocus: {
    title: string;
    subtitle: string;
    description: string;
    checkpoints: string[];
  };
  powertrainTune: {
    title: string;
    subtitle: string;
    description: string;
    keyMetrics: { label: string; value: string; unit?: string }[];
  };
  commonIssuesFixed: string;
}

export interface ServiceItem {
  id: number;
  step: string;
  title: string;
  tagline: string;
  description: string;
  iconName: string;
  importance: "CRITICAL" | "HIGH" | "ESSENTIAL";
  duration: string;
  amgGuarantee: string;
}

export const BIKES: BikeServiceProfile[] = [
  {
    id: "r15",
    name: "Yamaha R15 V4",
    category: "SUPERSPORT LIQUID-COOLED",
    engineType: "155cc 4V Liquid-Cooled SOHC VVA",
    recommendedServiceInterval: "Every 3,500 – 4,000 KM",
    sequenceFolder: "/images/sequences/r15",
    totalFrames: 226,
    framePrefix: "ezgif-frame-",
    frameExtension: ".webp",
    servicePackageEstimate: "Full Service from ₹1,499*",
    turnaroundTime: "3.5 Hours",
    intakeDiagnostics: {
      healthScore: "92%",
      engineOilStatus: "Motul 7100 10W-40 Synthetic Recommended",
      brakePadWear: "25% Left (Inspect ByBre Caliper)",
      coolantCondition: "High-Temp Radiator Purge Recommended",
    },
    inspectionFocus: {
      title: "CHASSIS & DELTABOX LASER ALIGNMENT",
      subtitle: "37mm Inverted Fork Seals & Monocross Linkage",
      description:
        "High-revving supersports put immense stress on steering head bearings, inverted USD fork oil, and front caliper slide pins. Our garage inspection checks for micro fork leaks and verifies rear suspension sag.",
      checkpoints: [
        "37mm USD Front Fork Damping & Dust Seal Inspection",
        "Dual-Channel ByBre Caliper Slide Pin De-Glazing",
        "Deltabox Frame & Swingarm Pivot Torque Check",
        "Slipper Clutch Free-Play & Cable Friction Purge",
      ],
    },
    powertrainTune: {
      title: "VVA & HIGH-RPM ENGINE SERVICE",
      subtitle: "Variable Valve Actuation Cam Profile & Radiator Flush",
      description:
        "Complete crankcase flush with Motul 7100 Ester Synthetic. Ultrasonic cleaning of the fuel injector nozzle and high-pressure radiator coolant purge to eliminate city overheating.",
      keyMetrics: [
        { label: "OIL CAPACITY", value: "1.05", unit: "Litre" },
        { label: "COOLANT TEMP", value: "85 - 95", unit: "°C" },
        { label: "SPARK GAP", value: "0.8", unit: "mm" },
        { label: "CHAIN SLACK", value: "25 - 30", unit: "mm" },
      ],
    },
    commonIssuesFixed:
      "Radiator overheating in bumper-to-bumper traffic, hard clutch pull, front fork seal seepage, and VVA switch hesitation.",
  },
  {
    id: "duke",
    name: "KTM Duke 200 / 390",
    category: "HIGH-COMPRESSION STREETFIGHTER",
    engineType: "199.5cc / 373cc Liquid-Cooled DOHC Single",
    recommendedServiceInterval: "Every 4,000 – 5,000 KM",
    sequenceFolder: "/images/sequences/duke",
    totalFrames: 240,
    framePrefix: "ezgif-frame-",
    frameExtension: ".webp",
    servicePackageEstimate: "Full Service from ₹1,799*",
    turnaroundTime: "4.0 Hours",
    intakeDiagnostics: {
      healthScore: "87%",
      engineOilStatus: "Motul 300V / 7100 15W-50 Required",
      brakePadWear: "30% (Radial 320mm Disc Check)",
      coolantCondition: "Cooling Circuit Pressure Bleed Due",
    },
    inspectionFocus: {
      title: "SPLIT-TRELLIS & WP APEX FORK OVERHAUL",
      subtitle: "WP 43mm Inverted Cartridge & Subframe Bolt Torque",
      description:
        "KTM singles produce substantial single-cylinder vibration. AMG garage protocol includes torque-wrench tightening of all trellis frame bolts, checking steering cone bearings, and inspecting the WP rear monoshock.",
      checkpoints: [
        "WP APEX 43mm Inverted Fork Fluid & Seal Service",
        "Split-Trellis High-Tensile Bolt Torque Calibration",
        "320mm Radial Caliper Deep Clean & Anti-Squeal Paste",
        "Radiator Fan Thermo-Switch & Sensor Activation Test",
      ],
    },
    powertrainTune: {
      title: "HIGH-COMPRESSION DOHC TUNING",
      subtitle: "Motul 15W-50 Ester Oil + Radiator Coolant Flush",
      description:
        "High compression requires strictly fresh Motul 15W-50 fully synthetic engine oil. We flush the radiator with ethylene-glycol coolant and ultrasonically clean the high-pressure fuel injector.",
      keyMetrics: [
        { label: "OIL SPEC", value: "15W-50", unit: "Synthetic" },
        { label: "VALVE CLEARANCE", value: "DOHC", unit: "Shim" },
        { label: "FAN TRIGGER", value: "96", unit: "°C" },
        { label: "SPROCKET PITCH", value: "520", unit: "O-Ring" },
      ],
    },
    commonIssuesFixed:
      "Coolant temperature spikes, valve clearance shim ticking, loose trellis subframe bolts, and hard gear shifts.",
  },
  {
    id: "xpulse",
    name: "Hero XPulse 200 4V",
    category: "ADVENTURE & TRAIL ENDURO",
    engineType: "199.6cc 4V Oil-Cooled Single",
    recommendedServiceInterval: "Every 3,000 – 3,500 KM",
    sequenceFolder: "/images/sequences/xpulse",
    totalFrames: 233,
    framePrefix: "ezgif-frame-",
    frameExtension: ".webp",
    servicePackageEstimate: "Full Service from ₹1,299*",
    turnaroundTime: "3.0 Hours",
    intakeDiagnostics: {
      healthScore: "89%",
      engineOilStatus: "10W-30 / 10W-40 Synthetic Blend Due",
      brakePadWear: "35% (Petal Disc Check)",
      coolantCondition: "Oil Cooler 7-Fin Matrix Clear",
    },
    inspectionFocus: {
      title: "LONG-TRAVEL LINKAGE & WHEEL SPOKE SERVICE",
      subtitle: "190mm Front Suspension & Off-Road Bearing Greasing",
      description:
        "Off-road dust and water crossings degrade wheel axle bearings and swingarm bush linkages quickly. AMG technicians dismantle wheel hubs, clean scored seals, and repack bearings with waterproof high-temp grease.",
      checkpoints: [
        "Front 21-inch & Rear 18-inch Spoke Tension Inspection",
        "Wheel Hub Bearing Waterproof Lithium Grease Repack",
        "Long-Travel 190mm Telescopic Damping Check",
        "Rear Suspension Linkage Bush Dismantle & Lubrication",
      ],
    },
    powertrainTune: {
      title: "OIL-COOLER FLUSH & TAPPET ADJUSTMENT",
      subtitle: "4-Valve Combustion Efficiency & Spark Gap Setting",
      description:
        "External oil cooler line flushing to ensure uninterrupted oil circulation. Precise intake and exhaust valve tappet clearance adjustment with feeler gauges for effortless cold starts and maximum low-end torque.",
      keyMetrics: [
        { label: "GROUND CLEARANCE", value: "220", unit: "mm" },
        { label: "VALVE LASH", value: "0.08", unit: "mm" },
        { label: "FORK STROKE", value: "190", unit: "mm" },
        { label: "AIR FILTER", value: "DUAL", unit: "Foam/Paper" },
      ],
    },
    commonIssuesFixed:
      "Linkage squeaks, water inside wheel hubs, sluggish oil cooler lines, and chain drop during off-road bumps.",
  },
  {
    id: "ntorq",
    name: "TVS NTorq 125",
    category: "AUTOMATIC CVTi SCOOTER",
    engineType: "124.8cc 3-Valve Single Cylinder Air-Cooled",
    recommendedServiceInterval: "Every 3,000 KM",
    sequenceFolder: "/images/sequences/ntorq",
    totalFrames: 224,
    framePrefix: "ezgif-frame-",
    frameExtension: ".webp",
    servicePackageEstimate: "Full Service from ₹999*",
    turnaroundTime: "2.5 Hours",
    intakeDiagnostics: {
      healthScore: "90%",
      engineOilStatus: "10W-30 Scooter Synthetic Oil Due",
      brakePadWear: "25% (Front 220mm Roto-Petal Disc)",
      coolantCondition: "Forced Air Cooling Shroud Clear",
    },
    inspectionFocus: {
      title: "CVT TRANSMISSION & VARIATOR OVERHAUL",
      subtitle: "Drive Belt, Roller Weights & Clutch Bell Degreasing",
      description:
        "City stop-and-go commuting glazes the automatic clutch shoes, causing low-speed shuddering and poor mileage. We dismantle the CVT case, degrease variator rollers, scuff clutch shoes, and inspect belt tension.",
      checkpoints: [
        "CVT Variator Roller Weight Cleaning & Wear Inspection",
        "Centrifugal Clutch Bell Degreasing (Eliminates Shudder)",
        "Kevlar Drive Belt Crack & Width Gauge Check",
        "Front Roto-Petal Disc Caliper & Rear Brake Shoe Scrub",
      ],
    },
    powertrainTune: {
      title: "3-VALVE HEAD DE-CARBONIZATION & TUNING",
      subtitle: "Throttle Body Ultrasonic Clean & Spark Plug Gap",
      description:
        "Carbon removal from the 3-valve combustion chamber. Throttle body sensor synchronization, battery voltage crank test, and synthetic scooter gear oil flush.",
      keyMetrics: [
        { label: "ENGINE OIL", value: "880", unit: "ml" },
        { label: "GEAR OIL", value: "120", unit: "ml" },
        { label: "BELT WIDTH", value: "18.5", unit: "mm" },
        { label: "BATTERY CCA", value: "12.6", unit: "Volts" },
      ],
    },
    commonIssuesFixed:
      "Low speed pickup shuddering, CVT belt squeal, front wheel vibration, and hard morning kick/self starts.",
  },
  {
    id: "splendor",
    name: "Hero Splendor Plus",
    category: "COMMUTER ECONOMY 100CC",
    engineType: "97.2cc Air-Cooled 4-Stroke OHC",
    recommendedServiceInterval: "Every 2,500 – 3,000 KM",
    sequenceFolder: "/images/sequences/splendor",
    totalFrames: 219,
    framePrefix: "ezgif-frame-",
    frameExtension: ".webp",
    servicePackageEstimate: "Full Service from ₹699*",
    turnaroundTime: "2.0 Hours",
    intakeDiagnostics: {
      healthScore: "94%",
      engineOilStatus: "Fresh 20W-40 / 10W-30 Mineral/Semi-Syn Due",
      brakePadWear: "30% (Internal Drum Brake Shoes Check)",
      coolantCondition: "Air Fin Airflow Path 100% Clear",
    },
    inspectionFocus: {
      title: "DRUM BRAKE & ENCLOSED CHAIN MAINTENANCE",
      subtitle: "Integrated Braking System (IBS) & Spoke True Check",
      description:
        "Enclosed drive chains accumulate grit inside the chain case. We open the case, wash the 428 chain in solvent, lubricate with heavy gear oil, and service the front & rear internal brake shoes.",
      checkpoints: [
        "Front & Rear Drum Brake Shoe De-glazing & Cam Lube",
        "Enclosed Chain Case Solvent Wash & Tension Set",
        "Integrated Braking System (IBS) Cable Equalizer Tune",
        "Handlebar Cone Set & Wheel Rim Spoke Tension Check",
      ],
    },
    powertrainTune: {
      title: "MILEAGE MAXIMIZATION & CARB/FI TUNE",
      subtitle: "Tappet Gap Setting (0.05mm) & Spark Plug Electrode",
      description:
        "Tappet valve clearance calibration to factory 0.05mm. Air-fuel mixture calibration, ultrasonic jet cleaning, and battery voltage check for the i3S idle-stop system.",
      keyMetrics: [
        { label: "OIL FILL", value: "900", unit: "ml" },
        { label: "TAPPET IN/EX", value: "0.05", unit: "mm" },
        { label: "CHAIN SLACK", value: "25", unit: "mm" },
        { label: "PLUG GAP", value: "0.7", unit: "mm" },
      ],
    },
    commonIssuesFixed:
      "Mileage drop, hard morning starting, chain clicking inside metal case, and sticky brake lever feel.",
  },
];

// The full 9-point service checklist requested by the user
export const FULL_SERVICES: ServiceItem[] = [
  {
    id: 1,
    step: "01",
    title: "Engine Oil + Oil Filter + Drain Bolt O-ring",
    tagline: "Fresh Oil & Leak-Proofing",
    description:
      "Complete crankcase flush using certified synthetic oil (Motul / Yamalube). Replacement of OEM micro-particle oil filter and new drain plug crush washer / O-ring to guarantee zero oil weeping.",
    iconName: "Droplets",
    importance: "CRITICAL",
    duration: "25 mins",
    amgGuarantee: "Torque-wrench drain bolt tightening. Zero leak guarantee.",
  },
  {
    id: 2,
    step: "02",
    title: "Air Filter Cleaning / Replacement",
    tagline: "Clean Air = Better Performance",
    description:
      "High-pressure reverse blowout of dry paper filters or ultrasonic wash & foam-oil impregnation of dual-layer filters. Eliminates air starvation for crisp throttle response and clean combustion.",
    iconName: "Wind",
    importance: "HIGH",
    duration: "15 mins",
    amgGuarantee: "Airbox chamber degreased. 100% zero dust bypass seal.",
  },
  {
    id: 3,
    step: "03",
    title: "Radiator Flush & Coolant Change",
    tagline: "Coolant Refresh for Cooling",
    description:
      "Complete de-mineralized radiator circuit purge with neutral flushing agent. Filled with high-temp glycol anti-freeze coolant (up to 135°C boiling threshold) to eliminate city overheating and cavitation.",
    iconName: "ThermometerSnowflake",
    importance: "CRITICAL",
    duration: "30 mins",
    amgGuarantee: "Thermo-sensor bleeding. Pressure test to ensure no head-gasket leak.",
  },
  {
    id: 4,
    step: "04",
    title: "Wheel & Axle Greasing",
    tagline: "Smooth & Easy Rolling",
    description:
      "Front and rear wheel dismounting, inspection of deep-groove ball bearings, dust seal replacement if scored, and high-temp Lithium complex axle greasing to eliminate rolling friction.",
    iconName: "Disc",
    importance: "ESSENTIAL",
    duration: "20 mins",
    amgGuarantee: "Dial-gauge axle spin verification for effortless rolling resistance.",
  },
  {
    id: 5,
    step: "05",
    title: "Brake Pads Inspection (20-30% Rule)",
    tagline: "Change on Time = Safe Braking",
    description:
      "Precision digital vernier caliper measurement of friction material thickness. Any pad below the 20-30% safety threshold is flagged immediately to prevent scoring expensive brake discs.",
    iconName: "ShieldAlert",
    importance: "CRITICAL",
    duration: "15 mins",
    amgGuarantee: "Disc run-out check and anti-squeal ceramic paste applied on piston shims.",
  },
  {
    id: 6,
    step: "06",
    title: "Brake Caliper Cleaning & Greasing",
    tagline: "Braking Sharp & Even",
    description:
      "Disassembly of floating caliper guide pins, degreasing sticky road sludge, removing ceramic dust from piston crowns, and lubricating slide pins with heat-resistant synthetic silicone grease.",
    iconName: "Sliders",
    importance: "HIGH",
    duration: "20 mins",
    amgGuarantee: "Guaranteed zero brake binding, even pad wear, and instant hydraulic bite.",
  },
  {
    id: 7,
    step: "07",
    title: "Chain & Sprocket Clean & Lube",
    tagline: "Front Sprocket Focus",
    description:
      "Deep scrub using O-ring safe solvent, removing front sprocket cover to extract caked road grit and black sludge. Laser alignment and slack adjustment (25-30mm) followed by high-tack ceramic lube.",
    iconName: "Link",
    importance: "HIGH",
    duration: "25 mins",
    amgGuarantee: "Front-to-rear laser alignment for zero sprocket tooth wear.",
  },
  {
    id: 8,
    step: "08",
    title: "Battery Terminal Cleaning & Protection",
    tagline: "Corrosion-Free & Reliable Start",
    description:
      "De-sulfation of lead terminals with brass wire brush, voltage load test under crank condition (12.4V+ min threshold), and petroleum jelly / dielectric grease sealant application.",
    iconName: "Zap",
    importance: "ESSENTIAL",
    duration: "10 mins",
    amgGuarantee: "Cold Cranking Amps (CCA) load test printout with every service.",
  },
  {
    id: 9,
    step: "09",
    title: "Clutch / Brake Lever Greasing & Spark Plug Check",
    tagline: "Smooth Ride & Strong Ignition",
    description:
      "Cable oiler flush with graphite lube for featherlight clutch pull. Removal, carbon cleaning, and feeler-gauge electrode gap adjustment (0.8-0.9mm) of spark plug for instant single-tap cold start.",
    iconName: "Wrench",
    importance: "HIGH",
    duration: "20 mins",
    amgGuarantee: "One-thumb clutch pull feel and instant single-tap cold start.",
  },
];

export const GARAGE_INFO = {
  name: "AMG Apex Moto Garage",
  legalName: "AMG Apex Moto Garage — Engineered for Excellence",
  tagline: "Engineered for Excellence",
  headline: "Two-Wheeler Precision Diagnostics, Dyno Tuning & Master Care",
  instagram: "team_amg._",
  instagramUrl: "https://instagram.com/team_amg._",
  phone: "09944795620",
  telHref: "tel:+919944795620",
  whatsappNumber: "919944795620",
  address: "Sengalipalayam, Kurudampalayam, Tamil Nadu 641022",
  gmapUrl: "https://maps.app.goo.gl/79vstHnXb5psjoFP7",
  hours: "Monday to Saturday: 08:30 AM – 08:30 PM (Sunday: On Appointment / Track Support)",
  metrics: [
    { label: "Bikes Serviced", value: "4,850+" },
    { label: "Diagnostic Accuracy", value: "99.8%" },
    { label: "Average Turnaround", value: "3.5 hrs" },
    { label: "Rider Satisfaction", value: "4.9 / 5.0" },
  ],
};

export const carData = {
  title: "AMG APEX MOTO GARAGE",
  bikes: BIKES,
  services: FULL_SERVICES,
  garage: GARAGE_INFO,
};

export default carData;
