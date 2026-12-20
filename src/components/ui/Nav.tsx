import { profile } from "@/data/profile";

const items = [
  { href: "#visas", label: "Experience" },
  { href: "#stamps", label: "Skills" },
  { href: "#journey", label: "Journey" },
  { href: "#projects", label: "Projects" },
  { href: "#endorsements", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-cover-deep/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-3 sm:px-10">
        <a href="#top" className="foil shrink-0 font-serif text-xl">
          {profile.givenNames} K.
        </a>
        <ul className="flex min-w-0 gap-5 overflow-x-auto text-sm whitespace-nowrap text-paper/70 [scrollbar-width:none]">
          {items.map((i) => (
            <li key={i.href}>
              <a href={i.href} className="transition-colors hover:text-foil-soft">
                {i.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
