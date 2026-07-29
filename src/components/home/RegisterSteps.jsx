import { FaWpforms, FaWhatsapp, FaMoneyCheckAlt } from "react-icons/fa";

const steps = [
  {
    icon: <FaWpforms />,
    title: "Fill Team Details",
    desc: "Complete the registration form."
  },
  {
    icon: <FaWhatsapp />,
    title: "WhatsApp Opens",
    desc: "Your registration message is generated automatically."
  },
  {
    icon: <FaMoneyCheckAlt />,
    title: "Send Payment",
    desc: "Attach the payment screenshot and send the message."
  }
];

function RegisterSteps() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6">

        <h2 className="mb-12 text-center text-4xl font-bold">
          How To Register
        </h2>

        <div className="grid gap-8 md:grid-cols-3">

          {steps.map((step, index) => (
            <div
              key={index}
              className="rounded-xl border border-zinc-800 bg-zinc-900 p-8 text-center transition hover:border-orange-500"
            >
              <div className="mb-6 flex justify-center text-6xl text-orange-500">
                {step.icon}
              </div>

              <h3 className="mb-3 text-2xl font-bold">
                {step.title}
              </h3>

              <p className="text-zinc-400">
                {step.desc}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default RegisterSteps;