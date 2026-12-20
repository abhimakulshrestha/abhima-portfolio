import type { Metadata } from "next";
import { IBM_Plex_Sans, Instrument_Serif, Space_Mono } from "next/font/google";
import SmoothScroll from "@/components/ui/SmoothScroll";
import { profile } from "@/data/profile";
import "./globals.css";

const instrument = Instrument_Serif({ variable: "--font-instrument", weight: "400", style: ["normal", "italic"], subsets: ["latin"] });
const plex = IBM_Plex_Sans({ variable: "--font-plex", weight: ["400", "500", "600"], subsets: ["latin"] });
const mrz = Space_Mono({ variable: "--font-mrz", weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${profile.givenNames} ${profile.surname} | Developer Passport`,
  description: `${profile.role} building GenAI agents, RAG systems and ML pipelines.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${instrument.variable} ${plex.variable} ${mrz.variable} antialiased`}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
