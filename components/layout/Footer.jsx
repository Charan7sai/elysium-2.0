import Link from "next/link";

const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Events", href: "/events" },
  { label: "Team", href: "/team" },
  { label: "Sponsors", href: "/sponsors" },
  { label: "About", href: "/about" },
];

export default function Footer() {
  return (
    <footer className="relative z-[1] border-t border-purple-primary/25 px-8 py-12 pb-8 text-center sm:px-16">
      <Link
        href="/"
        className="mb-4 inline-block cursor-pointer bg-gradient-to-br from-purple-primary to-cyan-neon bg-clip-text font-orbitron text-2xl font-black tracking-[0.2em] text-transparent transition-all hover:shadow-neon-purple"
      >
        ELYSIUM 2.0
      </Link>

      <div className="mb-6 flex flex-wrap items-center justify-center gap-6">
        {FOOTER_LINKS.map(({ label, href }) => (
          <Link
            key={href}
            href={href}
            className="text-xs uppercase tracking-[0.1em] text-white/35 transition-all duration-300 hover:text-purple-primary hover:drop-shadow-[0_0_8px_rgba(166,99,204,0.6)]"
          >
            {label}
          </Link>
        ))}
      </div>

      <div className="mx-auto mb-6 h-px max-w-md bg-gradient-to-r from-transparent via-purple-primary/20 to-transparent" />
    </footer>
  );
}
