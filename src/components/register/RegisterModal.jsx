import { useState } from "react";
import { generateWhatsAppLink } from "../../utils/whatsapp";


function RegisterModal({ open, onClose }) {
  const [form, setForm] = useState({
    teamName: "",
    leaderName: "",
    leaderUID: "",
    phone: "",

    player2: "",
    player2UID: "",

    player3: "",
    player3UID: "",

    player4: "",
    player4UID: "",

    substitute: "",
    substituteUID: "",
  });

  if (!open) return null;

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submit = () => {
    if (!form.teamName || !form.leaderName || !form.phone) {
      alert("Please fill all required fields.");
      return;
    }

    window.open(generateWhatsAppLink(form), "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-zinc-900 p-8">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-3xl font-bold">Register Team</h2>

          <button onClick={onClose} className="text-3xl">
            ×
          </button>
        </div>

        <div className="grid gap-4">
          <input
            className="rounded bg-zinc-800 p-3"
            placeholder="Team Name"
            name="teamName"
            onChange={handleChange}
          />

          <input
            className="rounded bg-zinc-800 p-3"
            placeholder="Leader Name"
            name="leaderName"
            onChange={handleChange}
          />

          <input
            className="rounded bg-zinc-800 p-3"
            placeholder="Leader UID"
            name="leaderUID"
            onChange={handleChange}
          />

          <input
            className="rounded bg-zinc-800 p-3"
            placeholder="Phone Number"
            name="phone"
            onChange={handleChange}
          />

          <hr className="border-zinc-700" />

          <input
            className="rounded bg-zinc-800 p-3"
            placeholder="Player 2 Name"
            name="player2"
            onChange={handleChange}
          />

          <input
            className="rounded bg-zinc-800 p-3"
            placeholder="Player 2 UID"
            name="player2UID"
            onChange={handleChange}
          />

          <input
            className="rounded bg-zinc-800 p-3"
            placeholder="Player 3 Name"
            name="player3"
            onChange={handleChange}
          />

          <input
            className="rounded bg-zinc-800 p-3"
            placeholder="Player 3 UID"
            name="player3UID"
            onChange={handleChange}
          />

          <input
            className="rounded bg-zinc-800 p-3"
            placeholder="Player 4 Name"
            name="player4"
            onChange={handleChange}
          />

          <input
            className="rounded bg-zinc-800 p-3"
            placeholder="Player 4 UID"
            name="player4UID"
            onChange={handleChange}
          />

          <input
            className="rounded bg-zinc-800 p-3"
            placeholder="Substitute Name (Optional)"
            name="substitute"
            onChange={handleChange}
          />

          <input
            className="rounded bg-zinc-800 p-3"
            placeholder="Substitute UID"
            name="substituteUID"
            onChange={handleChange}
          />

         <button
  onClick={submit}
  className="
  rounded-lg
  bg-green-500
  px-6
  py-3
  font-bold
  text-black
  hover:bg-green-600
  "
>
  Register on WhatsApp
</button>
        </div>
      </div>
    </div>
  );
}

export default RegisterModal;
