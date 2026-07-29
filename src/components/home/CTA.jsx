import { useState } from "react";
import RegisterModal from "../register/RegisterModal";

function CTA() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <section className="bg-orange-500 py-20">

        <div className="mx-auto max-w-5xl px-6 text-center">

          <h2 className="text-5xl font-black text-black">
            Ready To Compete?
          </h2>

          <p className="mt-6 text-xl text-black">
            Register your squad now and fight for the championship.
          </p>

          <button
            onClick={() => setOpen(true)}
            className="mt-8 rounded-lg bg-black px-8 py-4 text-lg font-bold text-white transition hover:bg-zinc-900"
          >
            Register Team
          </button>

        </div>

      </section>

      <RegisterModal
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}

export default CTA;