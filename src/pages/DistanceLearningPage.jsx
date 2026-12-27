import SectionHeader from '../components/SectionHeader'
import FeatureCard from '../components/FeatureCard'

function DistanceLearningPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <SectionHeader
        title="Distance learning with real academic support"
        description="Experience an online university designed for remote learners, complete with virtual classrooms, mentorship and assessment support."
      />
      <div className="mt-16 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="space-y-6">
          <p className="text-lg leading-8 text-slate-700">
            Our distance learning programs are built for adult learners who need flexibility without sacrificing academic quality, engagement, or support.
          </p>
          <div className="grid gap-6 sm:grid-cols-2">
            <FeatureCard title="Structured modules">Clear weekly milestones, assessments, and guided project work.</FeatureCard>
            <FeatureCard title="Live engagement">Interactive webinars, coaching sessions, and peer discussions.</FeatureCard>
            <FeatureCard title="Dedicated mentors">Faculty mentoring for research, career readiness, and course navigation.</FeatureCard>
            <FeatureCard title="Digital resources">Curated e-books, case studies, and toolkits for every course."> 
            </FeatureCard>
          </div>
        </div>
        <div className="rounded-[2rem] border border-brand-gold/25 bg-slate-950/80 p-10 shadow-soft">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.3em] text-brand-gold">Distance campus</p>
            <h3 className="text-3xl font-semibold text-white">A premium learning journey from anywhere.</h3>
            <p className="text-slate-600">
              Students and working professionals can access personalized support, course community, and progress tracking through our digital campus.
            </p>
            <div className="grid gap-4">
              <div className="rounded-3xl border border-brand-gold/25 bg-slate-950/75 p-6 shadow-sm">
                <p className="font-semibold text-white">Online tutoring</p>
                <p className="mt-2 text-sm text-slate-300">Study sessions and assignment review with instructors.</p>
              </div>
              <div className="rounded-3xl border border-brand-gold/25 bg-slate-950/75 p-6 shadow-sm">
                <p className="font-semibold text-white">Assessment guidance</p>
                <p className="mt-2 text-sm text-slate-300">Clear evaluation criteria with constructive feedback.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DistanceLearningPage
