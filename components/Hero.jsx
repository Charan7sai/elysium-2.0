import AnimatedTitle from "@/components/AnimatedTitle";
import { useRouter } from "next/router";
import CardDeck from "@/components/CardDeck";

const HERO_CARDS = [
  {
    image: "2.png",
  },
  {
    image: "5.JPG",
  },
  {
    image: "6.JPG",
  },
];

export default function Hero() {
  const router = useRouter();

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-wrap items-center justify-center gap-16 overflow-hidden px-8 pb-16 pt-24 sm:px-16 lg:flex-nowrap lg:gap-16"
    >
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover opacity-100"
      >
        <source src="35.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Left content */}
      <div className="relative z-10 max-w-[580px] flex-1 text-center lg:text-left">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-purple-primary/25 bg-purple-primary/10 px-4 py-1 text-xs uppercase tracking-[0.2em] text-white/50">
          <span className="inline-block h-1.5 w-1.5 animate-pulse-dot rounded-full bg-cyan-neon" />
          IEEE WIE FEST · 2026
        </div>

        <AnimatedTitle />

        <p className="mb-10 border-l-2 border-purple-primary pl-4 font-exo text-lg italic leading-relaxed text-white/55">
          Where innovation, technology, and creativity collide.
        </p>

        {/* buttons */}
        <div className="flex flex-wrap justify-center gap-4 lg:justify-start">
          <button
            type="button"
            onClick={() => router.push("/events")}
            className="rounded-md bg-gradient-to-br from-purple-primary to-purple-dark px-9 py-3.5 font-rajdhani text-sm font-bold uppercase tracking-[0.1em] text-white shadow-neon-purple transition-all duration-300 hover:-translate-y-0.5 hover:shadow-neon-purple-lg"
          >
            Explore Events
          </button>

          <a
            href="https://www.instagram.com/ieee.wiemuj/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-purple-primary/40 bg-transparent px-9 py-3.5 font-rajdhani text-sm font-bold uppercase tracking-[0.1em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-neon hover:text-cyan-neon hover:shadow-neon-cyan"
          >
            Register Now
          </a>
        </div>
      </div>

      {/* Right cards */}
      <div
  className="flex min-h-[640px] max-w-[480px] flex-1 flex-col items-center justify-center"
  style={{ transform: "translateX(50px)" }}
>
        <CardDeck
          cards={HERO_CARDS}
          width="360px"
          height="420px"
          deckWidth="340px"
          deckHeight="420px"
        />
      </div>
    </section>
  );
}