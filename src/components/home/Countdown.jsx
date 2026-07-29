import { useEffect, useState } from "react";

function Countdown() {
  const target = new Date("2026-09-15T23:59:59").getTime();

  const calculateTime = () => {
    const now = new Date().getTime();
    const distance = target - now;

    if (distance <= 0) {
      return {
        days: "00",
        hours: "00",
        minutes: "00",
        seconds: "00",
      };
    }

    return {
      days: String(Math.floor(distance / (1000 * 60 * 60 * 24))).padStart(2, "0"),
      hours: String(Math.floor((distance / (1000 * 60 * 60)) % 24)).padStart(2, "0"),
      minutes: String(Math.floor((distance / (1000 * 60)) % 60)).padStart(2, "0"),
      seconds: String(Math.floor((distance / 1000) % 60)).padStart(2, "0"),
    };
  };

  const [time, setTime] = useState(calculateTime());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(calculateTime());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const Item = ({ value, label }) => (
    <div className="rounded-xl border border-orange-500 bg-zinc-900 p-6 text-center">
      <h2 className="text-5xl font-black text-orange-500">{value}</h2>
      <p className="mt-2 text-zinc-400">{label}</p>
    </div>
  );

  return (
    <section className="bg-black py-20">
      <div className="mx-auto max-w-7xl px-6">

        <h2 className="mb-10 text-center text-4xl font-bold">
          Registration Ends In
        </h2>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          <Item value={time.days} label="Days" />
          <Item value={time.hours} label="Hours" />
          <Item value={time.minutes} label="Minutes" />
          <Item value={time.seconds} label="Seconds" />
        </div>

      </div>
    </section>
  );
}

export default Countdown;