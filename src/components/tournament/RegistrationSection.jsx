import { FaWhatsapp, FaMoneyBillWave, FaUsers, FaPaperPlane } from "react-icons/fa";
import tournament from "../../data/tournament";


const steps = [
  {
    icon: <FaMoneyBillWave />,
    title: "Pay Entry Fee",
    description:
      "Complete the entry payment before submitting your team details.",
  },
  {
    icon: <FaUsers />,
    title: "Prepare Team Details",
    description:
      "Keep player names, UID numbers, and team name ready.",
  },
  {
    icon: <FaPaperPlane />,
    title: "Send Registration",
    description:
      "Send your complete team information through WhatsApp.",
  },
];


function RegistrationSection() {


  const whatsappMessage =
    `Hello, I want to register my team for ${tournament.title}`;


  const whatsappLink =
    `https://wa.me/${tournament.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;


  return (

    <section className="bg-black py-24">

      <div className="mx-auto max-w-7xl px-6">


        <div className="mb-14 text-center">

          <p className="uppercase tracking-[6px] text-orange-500">
            Registration
          </p>

          <h2 className="mt-3 text-5xl font-black">
            How To Register
          </h2>

          <p className="mt-5 text-zinc-400">
            Follow these simple steps to join the tournament.
          </p>

        </div>



        <div className="grid gap-8 md:grid-cols-3">


          {steps.map((step)=>(
            
            <div
              key={step.title}
              className="
              rounded-2xl
              border
              border-zinc-800
              bg-zinc-900
              p-8
              "
            >

              <div className="mb-5 text-5xl text-orange-500">
                {step.icon}
              </div>


              <h3 className="text-2xl font-bold">
                {step.title}
              </h3>


              <p className="mt-4 text-zinc-400">
                {step.description}
              </p>


            </div>

          ))}


        </div>



        <div className="mt-16 text-center">


          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="
            inline-flex
            items-center
            gap-3
            rounded-xl
            bg-green-500
            px-10
            py-4
            text-lg
            font-bold
            text-black
            transition
            hover:scale-105
            "
          >

            <FaWhatsapp className="text-3xl"/>

            Register Team On WhatsApp

          </a>


        </div>


      </div>

    </section>

  );

}


export default RegistrationSection;