import SectionHeader from "@/components/SectionHeader";

const sponsors = [
  {
    name: "UNSTOP",
    role: "Powered By",
  },
  {
    name: "VISIONIAS",
    role: "Knowledge Partner",
  },
  {
    name: "EAZYDINER",
    role: "Food Partner",
  },
  {
    name: "JIOSAAVN",
    role: "Music Partner",
  },
  {
    name: "SUPERKICKS",
    role: "Fashion Partner",
  },
];

function SponsorCard({ sponsor }) {
  return (
    <div
      className="
        rounded-2xl border border-purple-primary/25
        bg-white/[0.03]
        p-8
        text-center
        backdrop-blur-md
        transition-all duration-300
        hover:-translate-y-1
        hover:border-cyan-neon
        hover:shadow-[0_0_30px_rgba(166,99,204,0.15)]
      "
    >
      <div className="font-orbitron text-2xl font-bold text-white">
        {sponsor.name}
      </div>

      <div className="mt-3 text-sm text-white/50 tracking-wide">
        {sponsor.role}
      </div>
    </div>
  );
}

export default function SponsorsContent() {
  return (
    <>
      <SectionHeader title="Our Sponsors" />

      <div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {sponsors.map((sponsor) => (
          <SponsorCard key={sponsor.name} sponsor={sponsor} />
        ))}
      </div>

      <div className="mt-14 text-center">
        <p className="mb-5 text-sm text-white/40">
          Want to sponsor Elysium 2.0?
        </p>

        <button
          type="button"
          className="rounded-md border border-purple-primary/40 px-9 py-3.5 font-rajdhani text-sm font-bold uppercase tracking-[0.1em] text-white transition-all duration-300 hover:border-cyan-neon hover:text-cyan-neon"
        >
          Get In Touch →
        </button>
      </div>
    </>
  );
}