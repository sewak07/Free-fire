import { Link } from "react-router-dom";
import {
  FaFire,
  FaWhatsapp,
  FaInstagram,
  FaFacebook,
  FaDiscord,
} from "react-icons/fa";

import tournament from "../../data/tournament";

function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-black">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}

          <div>
            <div className="flex items-center gap-3 text-2xl font-black">
              <div
                className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-lg
                bg-orange-500
                text-black
                "
              >
                <FaFire />
              </div>
              FF
              <span className="text-orange-500">ARENA</span>
            </div>

            <p className="mt-5 text-zinc-400">
              Nepal's community driven Free Fire esports tournament platform.
            </p>
          </div>

          {/* Quick Links */}

          <div>
            <h3 className="mb-5 text-xl font-bold">Quick Links</h3>

            <div className="flex flex-col gap-3 text-zinc-400">
              <Link to="/" className="hover:text-orange-500">
                Home
              </Link>

              <Link to="/tournament" className="hover:text-orange-500">
                Tournament
              </Link>

              <Link to="/rules" className="hover:text-orange-500">
                Rules
              </Link>

              <Link to="/contact" className="hover:text-orange-500">
                Contact
              </Link>
            </div>
          </div>

          {/* Tournament */}

          <div>
            <h3 className="mb-5 text-xl font-bold">Tournament</h3>

            <div className="space-y-3 text-zinc-400">
              <p>{tournament.mode}</p>

              <p>{tournament.server} Server</p>

              <p>{tournament.slots} Teams</p>

              <p>{tournament.prizePool} Prize Pool</p>
            </div>
          </div>

          {/* Social */}

          <div>
            <h3 className="mb-5 text-xl font-bold">Follow Us</h3>

            <div className="flex gap-4">
              <a
                href={tournament.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="
  flex
  h-12
  w-12
  items-center
  justify-center
  rounded-xl
  border
  border-zinc-800
  text-xl
  transition
  hover:border-orange-500
  hover:text-orange-500
  "
              >
                <FaInstagram />
              </a>

              <a
                href={tournament.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="
  flex
  h-12
  w-12
  items-center
  justify-center
  rounded-xl
  border
  border-zinc-800
  text-xl
  transition
  hover:border-orange-500
  hover:text-orange-500
  "
              >
                <FaFacebook />
              </a>

              <a
                href={`https://wa.me/${tournament.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-xl
                border
                border-zinc-800
                text-xl
                transition
                hover:border-orange-500
                hover:text-orange-500
                "
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div
        className="
        border-t
        border-zinc-800
        py-6
        text-center
        text-sm
        text-zinc-500
        "
      >
        © 2026 FF ARENA. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
