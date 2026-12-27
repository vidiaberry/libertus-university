import SectionHeader from '../components/SectionHeader'
import ProgramCard from '../components/ProgramCard'
import { programs } from '../data/siteData'

function ProgramsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <SectionHeader
        title="Programs for contemporary professionals"
        description="Explore degree pathways, certificate tracks, and skill-based programs built to help learners accelerate their careers."
      />
      <div className="mt-16 grid gap-8 lg:grid-cols-2 xl:grid-cols-3">
        {programs.map((program) => (
          <ProgramCard key={program.name} name={program.name} features={program.features} />
        ))}
      </div>
      <div className="mt-20 grid gap-8 lg:grid-cols-3">
        <div className="rounded-[2rem] border border-brand-gold/25 bg-slate-950/80 p-8 shadow-soft">
          <h3 className="text-xl font-semibold text-white">Career-ready paths</h3>
          <p className="mt-4 text-slate-600">
            Each program includes professional coaching, practical deliverables and a portfolio-ready outcome.
          </p>
        </div>
        <div className="rounded-[2rem] border border-brand-gold/25 bg-slate-950/80 p-8 shadow-soft">
          <h3 className="text-xl font-semibold text-white">Flexible enrollment</h3>
          <p className="mt-4 text-slate-600">
            Join individual courses or enroll in a full certificate with cohort-based sessions and on-demand learning.
          </p>
        </div>
        <div className="rounded-[2rem] border border-brand-gold/40 bg-brand-gold p-8 text-slate-950 shadow-soft">
          <h3 className="text-xl font-semibold">Scholarships & corporate pricing</h3>
          <p className="mt-4 text-slate-950/85">
            We offer custom pricing for organizations, training budgets, and executive teams seeking development packages.
          </p>
        </div>
      </div>
    </div>
  )
}

export default ProgramsPage
