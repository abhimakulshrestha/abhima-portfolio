import Passport from "@/components/passport/Passport";
import BoardingPasses from "@/components/sections/BoardingPasses";
import Contact from "@/components/sections/Contact";
import Endorsements from "@/components/sections/Endorsements";
import Journey from "@/components/sections/Journey";
import Stamps from "@/components/sections/Stamps";
import Visas from "@/components/sections/Visas";
import Nav from "@/components/ui/Nav";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <section
          id="top"
          className="flex min-h-svh flex-col items-center justify-center gap-10 overflow-hidden bg-[radial-gradient(ellipse_at_top,#1d3157,#0c1729_70%)] px-5 pt-24 pb-16"
        >
          <Passport />
          <p className="max-w-xl text-center leading-relaxed text-paper/70">{profile.summary}</p>
        </section>

        <div className="paper">
          <Visas />
          <Stamps />
          <Journey />
          <BoardingPasses />
          <Endorsements />
        </div>
      </main>
      <Contact />
    </>
  );
}
