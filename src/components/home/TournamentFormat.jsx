import {
  FaUsers,
  FaCrosshairs,
  FaMap,
  FaTrophy,
} from "react-icons/fa";

const format = [
  {
    icon: <FaUsers />,
    title: "48 Teams",
    desc: "Maximum 48 squads can participate.",
  },
  {
    icon: <FaMap />,
    title: "6 Matches",
    desc: "Battle across multiple classic maps.",
  },
  {
    icon: <FaCrosshairs />,
    title: "Points System",
    desc: "Placement points + kill points decide the champion.",
  },
  {
    icon: <FaTrophy />,
    title: "Champion",
    desc: "The squad with the highest total points wins.",
  },
];

function TournamentFormat() {
  return (
    <section className="bg-[#050505] py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">

          <p className="uppercase tracking-[6px] text-orange-500">
            Tournament
          </p>

          <h2 className="mt-3 text-5xl font-black">
            Match Format
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-zinc-400">
            Every match follows official competitive Free Fire rules.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {format.map((item) => (

            <div
              key={item.title}
              className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-orange-500 hover:shadow-xl hover:shadow-orange-500/20"
            >

              <div className="mb-6 text-5xl text-orange-500">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold">
                {item.title}
              </h3>

              <p className="mt-4 text-zinc-400">
                {item.desc}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default TournamentFormat;