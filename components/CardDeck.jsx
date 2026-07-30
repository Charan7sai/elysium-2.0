import { useState } from "react";

const POSITIONS = [
  { rotate: -8, tx: -30, ty: 20, z: 1 },
  { rotate: -3, tx: -10, ty: 10, z: 2 },
  { rotate: 2, tx: 10, ty: 0, z: 3 },
];

export default function CardDeck({
  cards = [],
  width = "280px",
  height = "360px",
  deckWidth = "320px",
  deckHeight = "400px",
}) {
  const [frontIndex, setFrontIndex] = useState(cards.length - 1);

  const handleShuffle = () => {
    setFrontIndex((prev) => (prev === 0 ? cards.length - 1 : prev - 1));
  };

  return (
    <div
      onClick={handleShuffle}
      onKeyDown={(e) => e.key === "Enter" && handleShuffle()}
      role="button"
      tabIndex={0}
      aria-label="Click to shuffle cards"
      className="relative cursor-pointer"
      style={{ width: deckWidth, height: deckHeight }}
    >
      {cards.map((card, i) => {
        const isFront = i === frontIndex;
        const offset = ((i - frontIndex) + cards.length) % cards.length;
        const posIdx = Math.min(offset, POSITIONS.length - 1);
        const pos = POSITIONS[posIdx];

        const transform = isFront
          ? "rotate(0deg) translate(20px, -10px) scale(1.03)"
          : `rotate(${pos.rotate}deg) translate(${pos.tx}px, ${pos.ty}px)`;

        const zIndex = isFront ? 10 : pos.z;

        return (
          <div
            key={i}
            className="absolute overflow-hidden rounded-2xl border border-purple-primary/25 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
            style={{
              width,
              height,
              transform,
              zIndex,
              boxShadow: isFront
                ? "0 30px 80px rgba(166,99,204,0.4)"
                : "0 20px 60px rgba(0,0,0,0.6)",
            }}
          >
            <img
              src={card.image}
              alt="event card"
              className="h-full w-full object-cover"
            />
          </div>
        );
      })}
    </div>
  );
}