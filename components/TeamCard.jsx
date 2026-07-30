import { useState } from "react";

const SOCIAL_ICONS = {
  linkedin: "in",
  twitter: "𝕏",
  github: "⌥",
  instagram: "IG",
  behance: "Be",
  dribbble: "Dr",
  email: "@",
  medium: "M",
};

function SocialButton({ label, href }) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={[
        "flex h-8 w-8 items-center justify-center rounded-lg border text-xs no-underline transition-all duration-300",
        hovered
          ? "border-purple-primary text-purple-primary shadow-[0_0_10px_rgba(166,99,204,0.3)]"
          : "border-purple-primary/25 text-white/40",
      ].join(" ")}
    >
      {label}
    </a>
  );
}

export default function TeamCard({ member }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={[
        "relative cursor-default overflow-hidden rounded-2xl border p-8 text-center backdrop-blur-md transition-all duration-300",
        hovered
          ? "-translate-y-2 border-purple-primary/50 shadow-[0_20px_60px_rgba(166,99,204,0.15)]"
          : "border-purple-primary/25 bg-white/[0.03] shadow-none",
      ].join(" ")}
    >
      <div
        className={[
          "absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-purple-primary to-cyan-neon transition-opacity duration-300",
          hovered ? "opacity-100" : "opacity-0",
        ].join(" ")}
      />

      <div className="mx-auto mb-5 h-24 w-24 overflow-hidden rounded-full border-2 border-purple-primary/25 shadow-[0_0_20px_rgba(166,99,204,0.2)]">
  {member.avatar ? (
    <img
      src={member.avatar}
      alt={member.name}
      className="h-full w-full rounded-full object-cover object-center"
    />
  ) : (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-purple-primary/30 to-cyan-neon/20">
      <span className="font-orbitron text-xl font-black text-purple-primary">
        {member.initials}
      </span>
    </div>
  )}
</div>

      <div className="mb-1 font-orbitron text-sm font-bold text-white">{member.name}</div>

      <div className="mb-5 text-sm tracking-wide text-purple-primary">{member.role}</div>

      <div className="flex justify-center gap-2.5">
        {Object.entries(member.socials || {}).map(([key, href]) => (
          <SocialButton key={key} label={SOCIAL_ICONS[key] || key} href={href} />
        ))}
      </div>
    </div>
  );
}
