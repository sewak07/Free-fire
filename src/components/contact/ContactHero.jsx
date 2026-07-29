function ContactHero() {

  return (

    <section className="relative flex min-h-[50vh] items-center justify-center overflow-hidden bg-black pt-20">

      <img
        src="/hero.jpg"
        alt="Contact"
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      />

      <div className="absolute inset-0 bg-black/80" />


      <div className="relative z-10 px-6 text-center">

        <p className="uppercase tracking-[6px] text-orange-500">
          Get In Touch
        </p>


        <h1 className="mt-5 text-5xl font-black md:text-6xl">
          Contact Organizer
        </h1>


        <p className="mx-auto mt-5 max-w-2xl text-zinc-400">
          Have questions about registration, payment, or tournament details?
          Contact our team directly.
        </p>


      </div>

    </section>

  );

}

export default ContactHero;