import SectionHeader from '../components/SectionHeader'
import FeatureCard from '../components/FeatureCard'

function TrainingPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <SectionHeader
        title="Training and coaching for teams and leaders"
        description="Custom workshops, executive coaching, and professional development programs tailored to corporate and individual goals."
      />
      <div className="mt-16 grid gap-12 lg:grid-cols-3">
        <FeatureCard title="Leadership workshops">Interactive sessions for teams, managers and executives.</FeatureCard>
        <FeatureCard title="Coaching clinics">One-on-one coaching with senior facilitators and learning strategists.</FeatureCard>
        <FeatureCard title="Organizational training">Cohort programs designed for company culture and business transformation.</FeatureCard>
      </div>
      <div className="mt-16 rounded-[2rem] border border-brand-gold/25 bg-slate-950/80 p-10 shadow-soft">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <h3 className="text-3xl font-semibold text-white">From content to capability</h3>
            <p className="mt-4 text-slate-600">
              Our training and coaching services connect academic knowledge with practical skill-building to help learners apply what they learn immediately.
            </p>
          </div>
          <div className="grid gap-4">
            <div className="rounded-3xl border border-brand-gold/25 bg-slate-950/75 p-6 shadow-sm">
              <p className="font-semibold text-white">Corporate readiness</p>
              <p className="mt-2 text-sm text-slate-300">Train teams around strategic priorities and performance goals.</p>
            </div>
            <div className="rounded-3xl border border-brand-gold/25 bg-slate-950/75 p-6 shadow-sm">
              <p className="font-semibold text-white">Learning transfer</p>
              <p className="mt-2 text-sm text-slate-300">Courses built for real-world application and long-term behavior change.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TrainingPage
