import { 
  FaWhatsapp, 
  FaInstagram, 
  FaFacebook 
} from "react-icons/fa";

import tournament from "../../data/tournament";


function OrganizerInfo() {

  const whatsapp = `https://wa.me/${tournament.whatsapp}`;

  const instagram = tournament.instagram;

  const facebook = tournament.facebook;


  return (

    <section className="bg-[#080808] py-24">

      <div className="mx-auto max-w-5xl px-6">

        <div
          className="
          rounded-3xl
          border
          border-zinc-800
          bg-zinc-900
          p-10
          text-center
          "
        >

          <h2 className="text-4xl font-black">
            Tournament Organizer
          </h2>


          <p className="mt-5 text-zinc-400">
            For registration, sponsorship, and support inquiries.
          </p>



          <div className="mt-10 flex flex-wrap justify-center gap-5">


            {/* WhatsApp */}

            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="
              flex
              items-center
              gap-3
              rounded-xl
              bg-green-500
              px-8
              py-4
              font-bold
              text-black
              transition
              hover:scale-105
              "
            >

              <FaWhatsapp className="text-2xl" />

              WhatsApp

            </a>



            {/* Instagram */}

            <a
              href={instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="
              flex
              items-center
              gap-3
              rounded-xl
              border
              border-zinc-700
              px-8
              py-4
              transition
              hover:border-orange-500
              "
            >

              <FaInstagram />

              Instagram

            </a>



            {/* Facebook */}

            <a
              href={facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="
              flex
              items-center
              gap-3
              rounded-xl
              border
              border-zinc-700
              px-8
              py-4
              transition
              hover:border-orange-500
              "
            >

              <FaFacebook />

              Facebook

            </a>


          </div>


        </div>

      </div>

    </section>

  );

}


export default OrganizerInfo;