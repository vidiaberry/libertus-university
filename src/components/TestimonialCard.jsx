function TestimonialCard({ quote, name, title }) {
  return (
    <div className="space-y-4 rounded-[2rem] border border-brand-gold/25 bg-slate-950/80 p-6 shadow-soft">
      <p className="text-slate-300">“{quote}”</p>
      <div>
        <p className="font-semibold text-white">{name}</p>
        <p className="text-sm text-slate-400">{title}</p>
      </div>
    </div>
  )
}

export default TestimonialCard
