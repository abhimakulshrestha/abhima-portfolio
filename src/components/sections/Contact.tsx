import { profile } from "@/data/profile";

const links = [
  { label: "Email me", href: `mailto:${profile.links.email}` },
  { label: "LinkedIn", href: profile.links.linkedin },
  { label: "GitHub", href: profile.links.github },
];

// Styled as the passport's back cover.
export default function Contact() {
  return (
    <footer id="contact" className="leather px-5 py-24 text-center sm:px-10">
      <h2 className="foil mx-auto max-w-3xl font-serif text-5xl leading-tight md:text-7xl">Next destination: your team?</h2>
      <p className="mx-auto mt-5 max-w-lg text-paper/75">
        I&apos;m open to GenAI, ML and data science roles. Send a message and I&apos;ll reply within a couple of days.
      </p>
      <ul className="mt-10 flex flex-wrap justify-center gap-4">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="inline-block rounded-full border border-foil/50 px-6 py-3 text-foil-soft transition-colors hover:bg-foil hover:text-cover"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-20 text-sm text-paper/40">
        {profile.givenNames} {profile.surname}, {profile.base}
      </p>
    </footer>
  );
}
