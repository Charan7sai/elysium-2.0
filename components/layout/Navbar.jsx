import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-4 left-1/2 z-50 w-[92%] max-w-7xl -translate-x-1/2">
      <div
        className="relative overflow-hidden rounded-full px-10 py-4"
        style={{
          background: "rgba(255, 255, 255, 0.08)",
          backdropFilter: "blur(28px) saturate(200%)",
          WebkitBackdropFilter: "blur(28px) saturate(200%)",
          border: "1px solid rgba(255,255,255,0.18)",
          boxShadow: `
            0 8px 40px rgba(0,0,0,0.25),
            inset 0 1px 0 rgba(255,255,255,0.25),
            inset 0 -1px 0 rgba(255,255,255,0.08),
            0 0 20px rgba(0,212,255,0.12)
          `,
        }}
      >
        {/* liquid glass reflections */}
        <div className="pointer-events-none absolute inset-0 rounded-full">
          {/* moving shine */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-liquid-shine" />

          {/* top reflection */}
          <div className="absolute top-0 left-0 h-1/2 w-full rounded-full bg-gradient-to-b from-white/30 via-white/10 to-transparent" />

          {/* bottom soft reflection */}
          <div className="absolute bottom-0 left-0 h-1/3 w-full rounded-full bg-gradient-to-t from-white/5 to-transparent" />
        </div>

        {/* content */}
        <div className="relative flex items-center justify-between">
          {/* left links */}
          <div className="flex items-center gap-10">
            <Link
              href="/"
              className="font-rajdhani text-base font-bold tracking-[0.14em] text-white/90 transition-all duration-300 hover:text-cyan-300"
            >
              HOME
            </Link>

            <Link
              href="/events"
              className="font-rajdhani text-base font-bold tracking-[0.14em] text-white/90 transition-all duration-300 hover:text-cyan-300"
            >
              EVENTS
            </Link>
          </div>

          {/* center logo */}
          <div className="absolute left-1/2 -translate-x-1/2">
            <Link
              href="/"
              className="font-orbitron text-3xl font-black tracking-[0.12em] text-cyan-300"
              style={{
                textShadow: "0 0 18px rgba(0,212,255,0.75)",
              }}
            >
              ELYSIUM 2.0
            </Link>
          </div>

          {/* right links */}
          <div className="flex items-center gap-10">
            <Link
              href="/team"
              className="font-rajdhani text-base font-bold tracking-[0.14em] text-white/90 transition-all duration-300 hover:text-cyan-300"
            >
              TEAM
            </Link>

            <Link
              href="/sponsors"
              className="font-rajdhani text-base font-bold tracking-[0.14em] text-white/90 transition-all duration-300 hover:text-cyan-300"
            >
              SPONSORS
            </Link>

            <Link
              href="/about"
              className="font-rajdhani text-base font-bold tracking-[0.14em] text-white/90 transition-all duration-300 hover:text-cyan-300"
            >
              ABOUT
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}