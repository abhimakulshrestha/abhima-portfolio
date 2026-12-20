import Flipbook, { type Section } from "@/components/book/Flipbook";
import Header from "@/components/canvas/Header";
import LeafShadows from "@/components/canvas/LeafShadows";
import PassPage from "@/components/pages/BoardingPass";
import { CertificationsLead, CertificationsMore } from "@/components/pages/Certifications";
import Contact from "@/components/pages/Contact";
import { BackCover, FrontCover } from "@/components/pages/Covers";
import { Awards, Education } from "@/components/pages/Endorsements";
import Departures from "@/components/pages/Departures";
import { DataPage, Hello } from "@/components/pages/Identity";
import Journey from "@/components/pages/Journey";
import { NumbersHero, NumbersList } from "@/components/pages/Numbers";
import Skills from "@/components/pages/Skills";
import Tickets from "@/components/pages/Tickets";
import { VisaPage, VisaPair, VisasIntro } from "@/components/pages/Visas";
import { projects, stamps, visas } from "@/data/profile";

// Page sides in reading order. Odd indexes are left pages, even are right pages on wide screens.
const pick = (...names: string[]) => names.map((n) => projects.find((p) => p.name === n)!);

const faces = [
  <FrontCover key="cover" />,
  <Hello key="hello" page={1} />,
  <DataPage key="data" page={2} />,
  <VisasIntro key="visas" page={3} />,
  <VisaPage key="v1" visa={visas[0]} no={1} page={4} />,
  <VisaPage key="v2" visa={visas[1]} no={2} page={5} />,
  <VisaPair key="v34" pair={visas.slice(2)} page={6} />,
  <NumbersHero key="num" page={7} />,
  <NumbersList key="numlist" page={8} />,
  <Skills key="s1" groups={stamps.slice(0, 3)} page={9} title="Cleared to use" />,
  <Skills key="s2" groups={stamps.slice(3)} page={10} />,
  <Journey key="journey" page={11} />,
  <Departures key="departures" page={12} />,
  <PassPage key="p1" projects={pick("SOSH'SS", "AI Currency Converter")} tone="mint" page={13} />,
  <PassPage key="p2" projects={pick("YouTube AI Analyzer", "MediVox")} tone="sun" page={14} />,
  <Tickets key="t1" projects={pick("AI Weather Update", "Olympic Analysis", "AI Image Enhancer")} page={15} />,
  <Education key="edu" page={16} />,
  <CertificationsLead key="certs1" page={17} />,
  <CertificationsMore key="certs2" page={18} />,
  <Awards key="awards" page={19} />,
  <Contact key="contact" page={20} />,
  <BackCover key="back" />,
];

const sections: Section[] = [
  { label: "Profile", face: 1, color: "#f1f2ec" },
  { label: "Experience", face: 3, color: "#f0575c" },
  { label: "Numbers", face: 7, color: "#f5c443" },
  { label: "Skills", face: 9, color: "#c9b6ea" },
  { label: "Journey", face: 11, color: "#ffffff" },
  { label: "Projects", face: 12, color: "#8fd8b5" },
  { label: "Education", face: 16, color: "#a9c1ff" },
  { label: "Certifications", face: 17, color: "#ffd6a5" },
  { label: "Contact", face: 20, color: "#d8ad4b" },
];

export default function Home() {
  return (
    <div className="canvas relative flex min-h-svh flex-col overflow-hidden">
      <div className="ruler pointer-events-none absolute inset-3 sm:inset-5" aria-hidden />
      <Header />
      <main className="flex flex-1 items-center justify-center px-3 pb-6">
        <h1 className="sr-only">Abhima Kulshrestha, developer passport</h1>
        <Flipbook faces={faces} sections={sections} />
      </main>
      <LeafShadows />
    </div>
  );
}
