function SectionHeader({ title, description }) {
  return (
    <div className="max-w-3xl space-y-3 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-gold">Vidia</p>
      <h2 className="text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
      <p className="text-slate-300">{description}</p>
    </div>
  )
}

export default SectionHeader
