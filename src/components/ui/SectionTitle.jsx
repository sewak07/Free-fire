function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-14 text-center">

      <p className="mb-2 uppercase tracking-[5px] text-orange-500">
        FF ARENA
      </p>

      <h2 className="text-4xl font-black">
        {title}
      </h2>

      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-zinc-400">
          {subtitle}
        </p>
      )}

    </div>
  );
}

export default SectionTitle;