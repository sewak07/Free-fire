import {
  FaUsers,
  FaMobileAlt,
  FaGlobe,
  FaGamepad,
  FaUserCheck,
} from "react-icons/fa";


const requirements = [
  {
    icon: <FaUsers />,
    title: "Squad Size",
    description:
      "Each team must have 4 main players and 1 optional substitute.",
  },
  {
    icon: <FaMobileAlt />,
    title: "Device",
    description:
      "Only mobile players are allowed. Emulator players are not permitted.",
  },
  {
    icon: <FaGlobe />,
    title: "Server",
    description:
      "All matches will be played on the official tournament server.",
  },
  {
    icon: <FaGamepad />,
    title: "Game Version",
    description:
      "Players must use the latest updated version of Free Fire.",
  },
  {
    icon: <FaUserCheck />,
    title: "Player Account",
    description:
      "Players must register with their original in-game account.",
  },
];


function TeamRequirements() {

  return (

    <section className="bg-[#080808] py-24">

      <div className="mx-auto max-w-7xl px-6">


        <div className="mb-14 text-center">

          <p className="uppercase tracking-[6px] text-orange-500">
            Registration
          </p>

          <h2 className="mt-3 text-5xl font-black">
            Team Requirements
          </h2>

          <p className="mt-5 text-zinc-400">
            Make sure your squad meets all requirements before registering.
          </p>

        </div>


        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {requirements.map((item) => (

            <div
              key={item.title}
              className="
              rounded-2xl
              border
              border-zinc-800
              bg-zinc-900
              p-8
              transition
              duration-300
              hover:-translate-y-2
              hover:border-orange-500
              hover:shadow-xl
              hover:shadow-orange-500/20
              "
            >

              <div className="mb-5 text-5xl text-orange-500">
                {item.icon}
              </div>


              <h3 className="text-2xl font-bold">
                {item.title}
              </h3>


              <p className="mt-4 text-zinc-400">
                {item.description}
              </p>


            </div>

          ))}

        </div>


      </div>

    </section>

  );

}


export default TeamRequirements;