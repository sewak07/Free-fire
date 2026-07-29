import { FaWhatsapp } from "react-icons/fa";
import tournament from "../../data/tournament";

function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${tournament.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-3xl text-white shadow-lg transition hover:scale-110"
    >
      <FaWhatsapp />
    </a>
  );
}

export default FloatingWhatsApp;