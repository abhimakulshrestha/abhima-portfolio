import { profile } from "@/data/profile";

const links = [
  { label: "Email", href: `mailto:${profile.links.email}` },
  { label: "LinkedIn", href: profile.links.linkedin },
  { label: "GitHub", href: profile.links.github },
];

export default function Header() {
  return (
    <header className="relative z-50 flex items-center justify-between gap-4 px-6 pt-6 pb-2 text-white sm:px-10 sm:pt-8">
      <p className="display text-2xl sm:text-3xl">
        {profile.givenNames} {profile.surname}
      </p>
      <ul className="flex gap-4 text-sm font-medium">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="opacity-85 underline-offset-4 transition-opacity hover:underline hover:opacity-100"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
