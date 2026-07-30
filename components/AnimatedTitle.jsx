import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const text = "ELYSIUM 2.0";

const colors = [
  "#ff66ff", // neon pink-purple
  "#ff4dff",
  "#f000ff",
  "#e100ff",
  "#d8b4fe", // soft lavender
  "#e9d5ff",
  "#00D4FF", // cyan contrast
  "#7DF9FF", // light cyan glow
  "#FFFFFF", // white highlight
  "#c084fc", // bright violet
];

function getRandomColor() {
  return colors[Math.floor(Math.random() * colors.length)];
}

function shuffleArray(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

export default function AnimatedTitle() {
  const [letterColors, setLetterColors] = useState(
    text.split("").map(() => "#FFFFFF")
  );

  useEffect(() => {
    let timeouts = [];

    const animateLoop = () => {
      const indices = shuffleArray(
        text.split("").map((_, i) => i)
      );

      indices.forEach((index, step) => {
        // color letter one by one
        const colorTimeout = setTimeout(() => {
          setLetterColors((prev) => {
            const updated = [...prev];
            updated[index] = getRandomColor();
            return updated;
          });

          // reset same letter after 5 sec
          const resetTimeout = setTimeout(() => {
            setLetterColors((prev) => {
              const updated = [...prev];
              updated[index] = "#FFFFFF";
              return updated;
            });
          }, 5000);

          timeouts.push(resetTimeout);
        }, step * 600);

        timeouts.push(colorTimeout);
      });
    };

    animateLoop();

    const interval = setInterval(() => {
      animateLoop();
    }, 5000);

    return () => {
      timeouts.forEach(clearTimeout);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="mb-6 inline-flex w-full items-center justify-center whitespace-nowrap lg:justify-start">
      <div className="inline-flex whitespace-nowrap text-[clamp(2.8rem,6.5vw,5.8rem)] font-orbitron font-black leading-none tracking-tight">
        {text.split("").map((char, index) => (
          <motion.span
            key={index}
            animate={{
              color: letterColors[index],
            }}
            whileHover={{
              y: -8,
              scale: 1.05,
              textShadow: "0 0 20px currentColor",
            }}
            transition={{
              duration: 0.4,
              ease: "easeInOut",
            }}
            className="cursor-pointer select-none"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </div>
    </div>
  );
}