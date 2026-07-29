import tournament from "../../data/tournament";

function TournamentDetails() {
  return (
    <section className="bg-[#080808] py-24">
      <div className="mx-auto max-w-6xl px-6">

        <h2 className="mb-12 text-center text-5xl font-black">
          Tournament Details
        </h2>

        <div className="grid gap-6 md:grid-cols-2">

          <div className="rounded-xl bg-zinc-900 p-6">
            <h3 className="mb-3 text-orange-500">Date</h3>
            <p>{tournament.date}</p>
          </div>

          <div className="rounded-xl bg-zinc-900 p-6">
            <h3 className="mb-3 text-orange-500">Entry Fee</h3>
            <p>{tournament.entryFee}</p>
          </div>

          <div className="rounded-xl bg-zinc-900 p-6">
            <h3 className="mb-3 text-orange-500">Server</h3>
            <p>{tournament.server}</p>
          </div>

          <div className="rounded-xl bg-zinc-900 p-6">
            <h3 className="mb-3 text-orange-500">Mode</h3>
            <p>{tournament.mode}</p>
          </div>

          <div className="rounded-xl bg-zinc-900 p-6">
            <h3 className="mb-3 text-orange-500">Room Time</h3>
            <p>{tournament.roomTime}</p>
          </div>

          <div className="rounded-xl bg-zinc-900 p-6">
            <h3 className="mb-3 text-orange-500">Match Time</h3>
            <p>{tournament.matchTime}</p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default TournamentDetails;