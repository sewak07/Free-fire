import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import faq from "../../data/faq";

function FAQ() {
  const [active, setActive] = useState(null);

  return (
    <section className="bg-zinc-950 py-24">
      <div className="mx-auto max-w-5xl px-6">

        <h2 className="mb-12 text-center text-4xl font-black">
          Frequently Asked Questions
        </h2>

        {faq.map((item, index) => (
          <div
            key={index}
            className="mb-4 overflow-hidden rounded-xl border border-zinc-800"
          >
            <button
              onClick={() =>
                setActive(active === index ? null : index)
              }
              className="flex w-full items-center justify-between bg-zinc-900 p-6 text-left"
            >
              <span className="text-lg font-semibold">
                {item.question}
              </span>

              <FaChevronDown
                className={`transition ${
                  active === index ? "rotate-180" : ""
                }`}
              />
            </button>

            {active === index && (
              <div className="bg-zinc-950 p-6 text-zinc-400">
                {item.answer}
              </div>
            )}
          </div>
        ))}

      </div>
    </section>
  );
}

export default FAQ;