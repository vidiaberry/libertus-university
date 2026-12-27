import SectionHeader from '../components/SectionHeader'
import FeatureCard from '../components/FeatureCard'

function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <SectionHeader
        title="A new learning ecosystem for Indonesian professionals"
        description="Vidia combines academic rigor, digital learning and professional leadership development into a premium online platform."
      />
      <div className="mt-16 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="space-y-8">
          <p className="text-lg leading-8 text-slate-700">
            We design modern programs and development pathways for individuals, companies, and educators. Our online campus is focused on quality, trust, and outcomes that matter to career-driven learners.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <FeatureCard title="Our mission">Deliver accessible premium education to professionals across every stage of their career.</FeatureCard>
            <FeatureCard title="Our method">Apply evidence-based learning with coaching, projects, and tools that support long-term growth.</FeatureCard>
          </div>
          <div className="rounded-[2rem] border border-brand-gold/25 bg-slate-950/70 p-8 shadow-soft">
            <p className="text-sm uppercase tracking-[0.3em] text-brand-gold">Core values</p>
            <ul className="mt-6 space-y-4 text-slate-300">
              <li>Professional excellence with rigorous curricula.</li>
              <li>Flexible learning anchored in structured guidance.</li>
              <li>Collaboration across business, education, and publishing.</li>
            </ul>
          </div>
        </div>
        <div className="space-y-6 rounded-[2rem] border border-brand-gold/25 bg-slate-950/70 p-10 shadow-soft">
          <div className="rounded-[2rem] border border-brand-gold/25 bg-slate-950/95 p-8 shadow-sm">
            <h3 className="text-xl font-semibold text-white">Why Vidia?</h3>
            <p className="mt-4 text-slate-600">
              Our university proposition combines online degree pathways with short-term certificates, training, coaching and publishing in one curated experience.
            </p>
          </div>
          <div className="grid gap-6">
            <FeatureCard title="Global-ready curriculum">Designed with international standards to support local and cross-border learners.</FeatureCard>
            <FeatureCard title="Premium support">Dedicated mentorship, research guidance, and student success teams for every cohort.</FeatureCard>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutPage
