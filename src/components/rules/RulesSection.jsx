const rules = [
  {
    title: "General Rules",
    items: [
      "Each team must register before the deadline.",
      "Players must provide correct information during registration.",
      "Organizer decisions will be considered final.",
    ],
  },

  {
    title: "Match Rules",
    items: [
      "Players must join the custom room before the given time.",
      "Late joining may result in disqualification.",
      "Team changes are not allowed after registration approval.",
    ],
  },


  {
    title: "Fair Play Rules",
    items: [
      "Hacks, scripts, and third-party tools are strictly prohibited.",
      "Emulator usage is not allowed.",
      "Abusive behavior towards players or organizers is forbidden.",
    ],
  },
];


function RulesSection() {


  return (

    <section className="bg-[#080808] py-24">

      <div className="mx-auto max-w-6xl px-6">


        <div className="space-y-8">


          {rules.map((rule)=>(

            <div
              key={rule.title}
              className="
              rounded-2xl
              border
              border-zinc-800
              bg-zinc-900
              p-8
              "
            >

              <h2 className="text-3xl font-black text-orange-500">
                {rule.title}
              </h2>


              <ul className="mt-5 space-y-3 text-zinc-300">

                {rule.items.map((item)=>(

                  <li key={item}>
                    • {item}
                  </li>

                ))}

              </ul>


            </div>

          ))}


        </div>


      </div>

    </section>

  );

}


export default RulesSection;