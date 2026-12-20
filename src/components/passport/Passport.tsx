"use client";

import { useEffect, useState } from "react";
import Cover from "./Cover";
import DataPage from "./DataPage";
import InnerCover from "./InnerCover";

// The page's one orchestrated moment: the passport swings open shortly after load.
// Pure CSS transitions (see .book / .cover-hinge in globals.css), so it runs on the compositor.
export default function Passport() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setOpen(true), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="book relative aspect-[5/7.6] w-[min(86vw,400px)] sm:aspect-[5/7] [perspective:2200px]" data-open={open}>
        <DataPage />
        <div className="cover-hinge absolute inset-0 origin-left [transform-style:preserve-3d]">
          <Cover onOpen={() => setOpen(true)} open={open} />
          <InnerCover />
        </div>
      </div>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="rounded-full border border-foil/40 px-5 py-2 text-sm text-foil-soft transition-colors hover:border-foil hover:text-foil"
      >
        {open ? "Close passport" : "Open passport"}
      </button>
    </div>
  );
}
