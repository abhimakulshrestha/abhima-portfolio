import type { Metadata } from "next";
import { Archivo, Instrument_Serif, Space_Mono } from "next/font/google";
import { profile } from "@/data/profile";
import "./globals.css";

const archivo = Archivo({ variable: "--font-archivo", axes: ["wdth"], subsets: ["latin"] });
const instrument = Instrument_Serif({ variable: "--font-instrument", weight: "400", style: ["normal", "italic"], subsets: ["latin"] });
const mrz = Space_Mono({ variable: "--font-mrz", weight: ["400", "700"], subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${profile.givenNames} ${profile.surname} | Developer Passport`,
  description: `${profile.givenNames} ${profile.surname}, ${profile.profession} building GenAI agents, RAG systems and ML pipelines.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${instrument.variable} ${mrz.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
