import { useState } from "react";

const STACK_POSITIONS = [
  { rotate: -6, tx: -20, ty: 15, z: 1 },
  { rotate: -2, tx: -5, ty: 5, z: 2 },
  { rotate: 3, tx: 15, ty: -5, z: 3 },
];

export default function EventCard({ event }) {
  const [topIdx, setTopIdx] = useState(event.cards.length - 1);
  const [ctaHover, setCtaHover] = useState(false);
  const isImageLeft = event.layout === "image-left";
  const accent = event.accentColor || "#A663CC";

  const handleShuffle = () => {
    setTopIdx((prev) =>
      prev === 0 ? event.cards.length - 1 : prev - 1
    );
  };

  const Rowir = isImageLeft ? "md:flex-row" : "md:flex-row-reverse";
  const imageBg = isImageLeft
    ? "bg-gradient-to-r from-purple-primary/[0.03] to-transparent"
    : "bg-gradient-to-l from-purple-primary/[0.03] to-transparent";

  return (
    <div
      className={`relative flex min-h-[520px] flex-col overflow-hidden border-t border-purple-primary/10 md:flex-row ${Rowir}`}
    >
      {/* left image stack */}
      <div
        onClick={handleShuffle}
        onKeyDown={(e) => e.key === "Enter" && handleShuffle()}
        role="button"
        tabIndex={0}
        className={`relative flex h-[360px] w-full cursor-pointer items-center justify-center md:h-[520px] md:w-1/2 ${imageBg}`}
      >
        {event.cards.map((card, i) => {
          const isTop = i === topIdx;
          const offset =
            ((i - topIdx) + event.cards.length) % event.cards.length;
          const posIdx = Math.min(
            offset,
            STACK_POSITIONS.length - 1
          );
          const pos = STACK_POSITIONS[posIdx];

          return (
            <div
              key={i}
              className="absolute overflow-hidden rounded-2xl border border-purple-primary/25 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
              style={{
                width: "340px",
                height: "380px",
                background: card.bg || "#1a0a2e",
                zIndex: isTop ? 10 : pos.z,
                transform: isTop
                  ? "rotate(0deg) scale(1.05)"
                  : `rotate(${pos.rotate}deg) translate(${pos.tx}px, ${pos.ty}px)`,
                boxShadow: isTop
                  ? "0 30px 80px rgba(166,99,204,0.4)"
                  : "0 20px 60px rgba(0,0,0,0.7)",
              }}
            >
              {card.image ? (
                <img
                  src={card.image}
                  alt={event.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
                  {card.emoji && (
                    <span className="text-8xl">{card.emoji}</span>
                  )}

                  {isTop && (
                    <div
                      className="font-orbitron text-2xl font-black uppercase text-center leading-tight"
                      style={{ color: accent }}
                    >
                      {event.name
                        .split("\n")
                        .map((line, index) => (
                          <div key={index}>
                            {line.toUpperCase()}
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* right text content */}
<div className="relative flex w-full flex-col justify-center px-8 py-10 md:w-1/2 md:px-16">
  <div
  className="pointer-events-none absolute right-12 top-8 select-none font-orbitron text-8xl font-black leading-none"
  style={{
    color: "rgba(166, 99, 204, 0.18)",
    textShadow: "0 0 20px rgba(166,99,204,0.25)",
  }}
  aria-hidden
>
  {event.number}
</div>

  <div
    className="mb-4 font-orbitron text-4xl font-black tracking-wide"
    style={{
      color: accent,
      textShadow: `0 0 18px ${accent}55`,
    }}
  >
    {event.name.split("\n").map((line, index) => (
      <div key={index}>{line}</div>
    ))}
  </div>

  <p className="mb-6 max-w-md text-base leading-relaxed text-white/55">
    {event.description}
  </p>

  <button
    type="button"
    className="mt-8 w-fit rounded-md border px-8 py-3 font-rajdhani text-sm font-bold uppercase tracking-[0.1em] transition-all duration-300"
    style={{
      borderColor: accent,
      backgroundColor: ctaHover ? accent : "transparent",
      boxShadow: ctaHover
        ? `0 0 30px ${accent}66`
        : "none",
      color: ctaHover ? "#fff" : accent,
    }}
    onMouseEnter={() => setCtaHover(true)}
    onMouseLeave={() => setCtaHover(false)}
  >
    View Event
  </button>
</div>
    </div>
  );
}