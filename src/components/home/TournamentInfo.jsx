import tournament from "../../data/tournament";

function TournamentInfo() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-10 text-center text-4xl font-bold">
          Tournament Information
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl bg-zinc-900 p-8">
            <h3 className="mb-6 text-2xl font-bold text-orange-500">Details</h3>

            <ul className="space-y-5">
              <li>Date : {tournament.date}</li>

              <li>Registration Ends : {tournament.registrationDeadline}</li>

              <li>Room Time : {tournament.roomTime}</li>

              <li>Match Time : {tournament.matchTime}</li>

              <li>Server : {tournament.server}</li>

              <li>Mode : {tournament.mode}</li>
            </ul>
          </div>
          <div className="rounded-xl bg-zinc-900 p-8">
            <img
              src="/poster.jpg"
              alt="Free Fire Tournament Poster"
              className="
      w-full
      rounded-lg
      object-cover
    "
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default TournamentInfo;
