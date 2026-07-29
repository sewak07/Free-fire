import { Link } from "react-router-dom";
import { useState } from "react";
import RegisterModal from "../register/RegisterModal";
import tournament from "../../data/tournament";


function Hero() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <section className="relative flex min-h-screen items-center overflow-hidden bg-black pt-20">

        {/* Background Image */}
        <img
          src="/hero.jpg"
          alt="Free Fire Hero"
          className="absolute inset-0 h-full w-full scale-110 object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/75" />

        {/* Orange Glow */}
        <div className="absolute -left-40 top-32 h-96 w-96 rounded-full bg-orange-500/20 blur-[130px]" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-orange-600/20 blur-[150px]" />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/60 to-[#050505]" />

        <div className="relative z-10 mx-auto max-w-7xl px-6">

          <div className="max-w-3xl">

            <p className="mb-4 uppercase tracking-[8px] text-orange-500">
              OFFICIAL COMMUNITY ESPORTS
            </p>

            <h1 className="text-5xl font-black leading-tight md:text-7xl">

              FREE FIRE

              <span className="block text-orange-500">
                CHAMPIONSHIP
              </span>

            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-300 md:text-xl">
              Join Nepal's ultimate Free Fire tournament.
              Compete with the best squads, fight for glory,
              and win exciting cash prizes.
            </p>

            <div className="mt-10 flex flex-wrap gap-5">

              <button
                onClick={() => setOpen(true)}
                className="rounded-xl bg-orange-500 px-8 py-4 text-lg font-bold transition-all duration-300 hover:scale-105 hover:bg-orange-600 hover:shadow-2xl hover:shadow-orange-500/40"
              >
                Register Team
              </button>

              <Link
                to="/rules"
                className="rounded-xl border border-orange-500 px-8 py-4 text-lg font-semibold transition-all duration-300 hover:bg-orange-500 hover:text-white"
              >
                Tournament Rules
              </Link>

            </div>

            {/* Statistics */}

            <div className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4">

              <div>
                <h2 className="text-4xl font-black text-orange-500">
                  {tournament.slots}
                </h2>
                <p className="mt-2 text-zinc-400">
                  Teams
                </p>
              </div>

              <div>
                <h2 className="text-4xl font-black text-orange-500">
                  {tournament.prizePool}
                </h2>
                <p className="mt-2 text-zinc-400">
                  Prize Pool
                </p>
              </div>

              <div>
                <h2 className="text-4xl font-black text-orange-500">
                  {tournament.mode}
                </h2>
                <p className="mt-2 text-zinc-400">
                  Mode
                </p>
              </div>

              <div>
                <h2 className="text-4xl font-black text-orange-500">
                  LIVE
                </h2>
                <p className="mt-2 text-zinc-400">
                  Streaming
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>

      <RegisterModal
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}

export default Hero;