import type { Metadata } from "next";
import { Orbitron, Rajdhani } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rajdhani",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AMG Apex Moto Garage — Engineered for Excellence",
  description:
    "Precision two-wheeler servicing, diagnostics, and appointment booking at AMG Apex Moto Garage, Sengalipalayam, Kurudampalayam, Tamil Nadu.",
  keywords: [
    "AMG Apex Moto Garage",
    "Two wheeler service Coimbatore",
    "Kurudampalayam bike garage",
    "Yamaha R15 V4 service",
    "KTM Duke service",
    "Hero Xpulse service",
    "TVS Ntorq service",
    "Bike appointment booking",
  ],
  authors: [{ name: "AMG Apex Moto Garage" }],
  icons: {
    icon: "/images/logo/amg-logo.webp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${orbitron.variable} ${rajdhani.variable} dark`}>
      <body className="bg-[#060909] text-white font-sans antialiased selection:bg-[#14A89C] selection:text-[#060909] overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
