import {
  FaCrown,
  FaMedal,
  FaAward,
} from "react-icons/fa";

const prizes = [
  {
    place: "Champion",
    amount: "Rs. 12,000",
    color: "text-yellow-400",
    icon: <FaCrown />,
  },
  {
    place: "Runner Up",
    amount: "Rs. 6,000",
    color: "text-gray-300",
    icon: <FaMedal />,
  },
  {
    place: "Third Place",
    amount: "Rs. 2,000",
    color: "text-orange-400",
    icon: <FaAward />,
  },
];

function PrizePool() {
  return (
    <section className="bg-zinc-950 py-24">

      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">

          <p className="uppercase tracking-[6px] text-orange-500">
            Rewards
          </p>

          <h2 className="mt-3 text-5xl font-black">
            Prize Distribution
          </h2>

        </div>

        <div className="grid gap-8 md:grid-cols-3">

          {prizes.map((item) => (

            <div
              key={item.place}
              className="rounded-2xl border border-orange-500/20 bg-zinc-900 p-10 text-center transition-all duration-300 hover:-translate-y-2 hover:border-orange-500 hover:shadow-xl hover:shadow-orange-500/20"
            >

              <div className={`mb-6 text-6xl ${item.color}`}>
                {item.icon}
              </div>

              <h3 className="text-3xl font-bold">
                {item.place}
              </h3>

              <p className="mt-5 text-4xl font-black text-orange-500">
                {item.amount}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default PrizePool;