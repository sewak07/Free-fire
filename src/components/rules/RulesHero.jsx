function RulesHero() {

  return (

    <section className="relative flex min-h-[50vh] items-center justify-center overflow-hidden bg-black pt-20">

      <img
        src="/hero.jpg"
        alt="Rules"
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      />

      <div className="absolute inset-0 bg-black/80" />


      <div className="relative z-10 text-center px-6">

        <p className="uppercase tracking-[6px] text-orange-500">
          Official Guidelines
        </p>


        <h1 className="mt-5 text-5xl md:text-6xl font-black">
          Tournament Rules
        </h1>


        <p className="mt-5 max-w-2xl text-zinc-400">
          Fair play, competitive spirit, and professional gameplay standards.
        </p>


      </div>

    </section>

  );

}


export default RulesHero;