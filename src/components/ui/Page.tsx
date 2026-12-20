import type { ReactNode } from "react";

type Props = {
  id: string;
  page: number;
  title: string;
  intro: string;
  children: ReactNode;
};

// One "passport page": numbered like a real booklet, with a title and a plain one-line intro.
export default function Page({ id, page, title, intro, children }: Props) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-paper-edge px-5 py-20 sm:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <header className="mb-12 flex items-end justify-between gap-6">
          <div>
            <h2 className="font-serif text-5xl leading-none md:text-7xl">{title}</h2>
            <p className="mt-4 max-w-xl text-ink-soft">{intro}</p>
          </div>
          <span className="font-serif text-2xl text-ink-soft/60 italic" aria-label={`Page ${page}`}>
            {page}
          </span>
        </header>
        {children}
      </div>
    </section>
  );
}
