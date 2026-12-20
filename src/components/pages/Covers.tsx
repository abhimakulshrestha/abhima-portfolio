import DotEmblem from "@/components/ui/DotEmblem";
import { profile } from "@/data/profile";

export function FrontCover() {
  return (
    <div className="leather flex h-full flex-col items-center justify-between px-[8cqw] pt-[9cqw] pb-[8cqw] text-white">
      <div className="flex w-full justify-between font-mono text-[2.4cqw] opacity-70">
        <span>No. {profile.passportNo}</span>
        <span>IND</span>
      </div>
      <p className="display -mt-[2cqw] text-center text-[14.5cqw]">
        Developer
        <br />
        Passport
      </p>
      <DotEmblem className="w-[52cqw] text-white/90" />
      <p className="font-serif text-[4.6cqw] italic opacity-90">
        {profile.givenNames} {profile.surname}
      </p>
    </div>
  );
}

export function BackCover() {
  return (
    <div className="leather flex h-full flex-col items-center justify-end pb-[10cqw] text-white">
      <DotEmblem className="w-[14cqw] text-white/70" />
      <p className="mt-[3cqw] font-mono text-[2.3cqw] opacity-60">Issued in {profile.base}</p>
    </div>
  );
}
