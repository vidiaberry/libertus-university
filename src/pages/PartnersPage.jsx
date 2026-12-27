import SectionHeader from '../components/SectionHeader'
import { partners } from '../data/siteData'

function PartnersPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <SectionHeader
        title="Partners shaping our learning ecosystem"
        description="We work with academic institutions, publishers, and industry networks to build programs that matter."
      />
      <div className="mt-16 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
        {partners.map((partner) => (
          <div key={partner} className="rounded-[2rem] border border-brand-gold/25 bg-slate-950/80 p-8 text-center shadow-soft">
            <p className="font-semibold text-white">{partner}</p>
          </div>
        ))}
      </div>
      <div className="mt-20 rounded-[2rem] border border-brand-gold/25 bg-slate-950/80 p-10 text-white shadow-soft">
        <h3 className="text-3xl font-semibold">Partner with Vidia</h3>
        <p className="mt-4 max-w-2xl text-slate-100">
          Collaborate with us on curriculum design, training rollout, library publishing, and student professional development.
        </p>
      </div>
    </div>
  )
}

export default PartnersPage
