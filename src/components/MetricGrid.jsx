function MetricGrid({ items }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((metric) => (
        <div key={metric.label} className="rounded-3xl border border-brand-gold/25 bg-slate-950/80 p-6 text-center shadow-soft">
          <p className="text-3xl font-semibold text-white">{metric.value}</p>
          <p className="mt-2 text-sm text-slate-500">{metric.label}</p>
        </div>
      ))}
    </div>
  )
}

export default MetricGrid
