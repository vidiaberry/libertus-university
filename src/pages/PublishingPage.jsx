import SectionHeader from '../components/SectionHeader'
import FeatureCard from '../components/FeatureCard'

function PublishingPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <SectionHeader
        title="Publishing services for educators and authors"
        description="Develop books, courseware, and academic materials that support learning, research, and professional development."
      />
      <div className="mt-16 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="space-y-6">
          <p className="text-lg leading-8 text-slate-700">
            Our publishing offering helps subject matter experts transform ideas into professional books, learning assets, and digital course materials.
          </p>
          <div className="grid gap-6 sm:grid-cols-2">
            <FeatureCard title="Editorial support">Content editing, proofreading, and design guidance.</FeatureCard>
            <FeatureCard title="Course materials">Books, workbooks, and digital learning assets for online programs.</FeatureCard>
            <FeatureCard title="Research publishing">Academic support for dissertations, journals, and case studies.</FeatureCard>
            <FeatureCard title="Distribution strategy">Launch planning and partner engagement for books and course resources.</FeatureCard>
          </div>
        </div>
        <div className="rounded-[2rem] border border-brand-gold/25 bg-slate-950/80 p-10 shadow-soft">
          <div className="space-y-6">
            <h3 className="text-3xl font-semibold text-white">Create premium learning content.</h3>
            <p className="text-slate-600">
              Support your thought leadership with materials that elevate learning experiences and help your audience engage deeply.
            </p>
            <div className="grid gap-4">
              <div className="rounded-3xl border border-brand-gold/25 bg-slate-950/75 p-6 shadow-sm">
                <p className="font-semibold text-white">Book development</p>
                <p className="mt-2 text-sm text-slate-300">Transform ideas into professional publications and course guides.</p>
              </div>
              <div className="rounded-3xl border border-brand-gold/25 bg-slate-950/75 p-6 shadow-sm">
                <p className="font-semibold text-brand-navy">Learning design</p>
                <p className="mt-2 text-sm text-slate-600">Create learning experiences aligned with your audience’s goals.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PublishingPage
