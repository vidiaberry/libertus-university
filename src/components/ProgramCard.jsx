function ProgramCard({ name, features }) {
  return (
    <div className="rounded-[2rem] border border-brand-gold/25 bg-slate-950/80 p-6 shadow-soft transition hover:-translate-y-1 hover:border-brand-gold/40 xl:p-8">
      <h3 className="text-xl font-semibold text-white">{name}</h3>
      <ul className="mt-5 space-y-3 text-slate-600">
        {features.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span className="mt-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand-gold text-sm font-semibold text-white">✓</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ProgramCard
