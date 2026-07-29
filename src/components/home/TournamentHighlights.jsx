import {
  FaCalendarAlt,
  FaClock,
  FaServer,
  FaUsers,
  FaGamepad,
  FaMapMarkedAlt,
} from "react-icons/fa";

import tournament from "../../data/tournament";

const highlights = [
  {
    icon: <FaCalendarAlt />,
    title: "Tournament Date",
    value: tournament.date,
  },
  {
    icon: <FaClock />,
    title: "Room Time",
    value: tournament.roomTime,
  },
  {
    icon: <FaClock />,
    title: "Match Time",
    value: tournament.matchTime,
  },
  {
    icon: <FaServer />,
    title: "Server",
    value: tournament.server,
  },
  {
    icon: <FaUsers />,
    title: "Slots",
    value: tournament.slots,
  },
  {
    icon: <FaGamepad />,
    title: "Mode",
    value: tournament.mode,
  },
  {
    icon: <FaMapMarkedAlt />,
    title: "Map",
    value: tournament.map,
  },
];

function TournamentHighlights() {
  return (
    <section className="bg-[#080808] py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <p className="uppercase tracking-[5px] text-orange-500">
            Tournament
          </p>

          <h2 className="mt-2 text-5xl font-black">
            Event Highlights
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-zinc-400">
            Everything you need to know before registering your squad.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8 transition duration-300 hover:-translate-y-2 hover:border-orange-500 hover:shadow-xl hover:shadow-orange-500/20"
            >
              <div className="mb-6 text-5xl text-orange-500">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold">
                {item.title}
              </h3>

              <p className="mt-3 text-zinc-400">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TournamentHighlights;