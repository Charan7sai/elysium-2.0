export default function SectionHeader({ eyebrow, title, center = true }) {
  return (
    <div
      className={[
        "px-8 pb-12",
        center ? "text-center" : "text-left",
      ].join(" ")}
    >
      {eyebrow && (
        <span className="mb-4 inline-block rounded-full border border-purple-primary/30 px-4 py-1 text-xs uppercase tracking-[0.3em] text-purple-primary">
          {eyebrow}
        </span>
      )}

      <h2 className="mt-2 block bg-gradient-to-br from-white to-white/60 bg-clip-text font-orbitron text-[clamp(2rem,5vw,3.5rem)] font-black text-transparent">
        {title}
      </h2>
    </div>
  );
}
