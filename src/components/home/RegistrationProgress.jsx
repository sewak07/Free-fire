import tournament from "../../data/tournament";

function RegistrationProgress() {

    const percentage =
        (tournament.registered / 48) * 100;

    return (

        <section className="bg-[#090909] py-24">

            <div className="mx-auto max-w-5xl px-6">

                <div className="mb-12 text-center">

                    <p className="uppercase tracking-[5px] text-orange-500">

                        Registration

                    </p>

                    <h2 className="mt-3 text-5xl font-black">

                        Team Slots Filled

                    </h2>

                </div>

                <div className="rounded-2xl bg-zinc-900 p-10">

                    <div className="mb-4 flex justify-between">

                        <span>Registered Teams</span>

                        <span>
                            {tournament.registered} / {tournament.slots}
                        </span>

                    </div>

                    <div className="h-5 overflow-hidden rounded-full bg-zinc-800">

                        <div
                            className="h-full rounded-full bg-orange-500 transition-all duration-1000"
                            style={{
                                width: `${percentage}%`,
                            }}
                        />

                    </div>

                    <div className="mt-4 flex justify-between text-sm text-zinc-400">
                        <span>Limited Slots</span>
                        <span>{48 - tournament.registered} Teams Left</span>
                    </div>

                </div>

            </div>

        </section>

    );

}

export default RegistrationProgress;