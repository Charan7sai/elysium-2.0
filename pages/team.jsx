import TeamCard from "@/components/TeamCard";

const convenors = [
  {
    name: "KASHISH",
    role: "Chairperson",
    avatar: "/28.png",
  },
  {
    name: "GUNEET",
    role: "Vice Chairperson",
    avatar: "/29.png",
  },
  {
    name: "ISHANI",
    role: "HRD",
    avatar: "/27.png",
  },
  {
    name: "SHAMBHAVI",
    role: "Managing Director",
    avatar: "/30.png",
  },
  {
    name: "AKSHIT",
    role: "Treasurer",
    avatar: "/31.png",
  },
  {
    name: "AARAV",
    role: "Technical Secretary",
    avatar: "/33.png",
  },
  {
    name: "TANISHK",
    role: "General Secretary",
    avatar: "/32.png",
  },
];

export default function TeamPage() {
  return (
    <section className="min-h-screen px-10 py-20">
      <h1 className="mb-16 text-center font-orbitron text-6xl font-black text-white">
        CONVENORS
      </h1>

      {/* top row */}
      <div className="mx-auto mb-12 grid max-w-3xl grid-cols-1 gap-8 md:grid-cols-2">
        {convenors.slice(0, 2).map((member) => (
          <TeamCard key={member.name} member={member} />
        ))}
      </div>

      {/* bottom row */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-3 lg:grid-cols-5">
        {convenors.slice(2).map((member) => (
          <TeamCard key={member.name} member={member} />
        ))}
      </div>
    </section>
  );
}