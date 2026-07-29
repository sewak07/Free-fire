import schedule from "../../data/schedule";
import { FaCalendarAlt, FaClock } from "react-icons/fa";

function Schedule() {
  return (
    <section className="bg-black py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-14 text-center">

          <p className="uppercase tracking-[6px] text-orange-500">
            Timeline
          </p>

          <h2 className="mt-3 text-5xl font-black">
            Tournament Schedule
          </h2>

          <p className="mt-5 text-zinc-400">
            Stay updated with every important event.
          </p>

        </div>

        <div className="space-y-6">

          {schedule.map((item) => (

            <div
              key={item.stage}
              className="flex flex-col justify-between gap-6 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 transition hover:border-orange-500 md:flex-row md:items-center"
            >

              <div>

                <h3 className="text-2xl font-bold">
                  {item.stage}
                </h3>

                <div className="mt-3 flex flex-wrap gap-6 text-zinc-400">

                  <span className="flex items-center gap-2">
                    <FaCalendarAlt />
                    {item.date}
                  </span>

                  <span className="flex items-center gap-2">
                    <FaClock />
                    {item.time}
                  </span>

                </div>

              </div>

              <span
                className={`rounded-full px-5 py-2 font-semibold ${
                  item.status === "Open"
                    ? "bg-green-500 text-black"
                    : "bg-orange-500 text-black"
                }`}
              >
                {item.status}
              </span>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Schedule;
