import SectionHeader from "@/components/SectionHeader";
import { aboutCards } from "@/data/aboutData";

function AboutCard({ card }) {
  return (
    <div
      className={[
        "relative overflow-hidden rounded-2xl border border-purple-primary/25 bg-purple-primary/10 p-10",
        card.fullWidth ? "md:col-span-2" : "",
      ].join(" ")}
    >
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-purple-primary to-transparent" />
      <div className="mb-4 text-3xl">{card.icon}</div>
      {card.isHero ? (
        <h3 className="mb-6 bg-gradient-to-br from-white to-white/60 bg-clip-text font-orbitron text-[clamp(1.5rem,4vw,2.5rem)] font-black leading-snug text-transparent">
          {card.title}
        </h3>
      ) : (
        <h3 className="mb-4 font-orbitron text-base font-bold tracking-wide text-purple-primary">
          {card.title}
        </h3>
      )}
      <p className="text-[0.95rem] leading-relaxed text-white/55">{card.text}</p>
    </div>
  );
}

export default function AboutContent() {
  return (
    <>
      <SectionHeader title="About Elysium" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {aboutCards.map((card) => (
          <AboutCard key={card.id} card={card} />
        ))}
      </div>
      <div className="mt-16 rounded-2xl border border-purple-primary/25 bg-gradient-to-br from-purple-primary/10 to-cyan-neon/5 p-12 text-center">
        <h4 className="mb-3 font-orbitron text-2xl font-black text-white">
          Ready to be part of history?
        </h4>
        <p className="mb-6 text-sm text-white/45">
          Registration closes soon. Secure your spot at Elysium 2.0.
        </p>
        <button
          type="button"
          className="rounded-md bg-gradient-to-br from-purple-primary to-purple-dark px-9 py-3.5 font-rajdhani text-sm font-bold uppercase tracking-[0.1em] text-white shadow-neon-purple transition-all duration-300 hover:-translate-y-0.5 hover:shadow-neon-purple-lg"
        >
          Register Now
        </button>
      </div>
    </>
  );
}
