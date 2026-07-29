import tournament from "../../data/tournament";

function TournamentHero() {
  return (
    <section className="relative flex min-h-[60vh] items-center justify-center overflow-hidden bg-black pt-20">

      <img
        src="/poster.jpg"
        alt="Tournament"
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      />

      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10 text-center">

        <p className="uppercase tracking-[6px] text-orange-500">
          Official Tournament
        </p>

        <h1 className="mt-5 text-6xl font-black">
          {tournament.title}
        </h1>

        <p className="mt-6 text-zinc-300">
          Everything you need to know before joining.
        </p>

      </div>

    </section>
  );
}

export default TournamentHero;