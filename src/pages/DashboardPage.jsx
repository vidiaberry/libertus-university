function DashboardPage() {
  return (
    <div className="min-h-[calc(100vh-96px)] bg-slate-950/10 py-20">
      <div className="mx-auto max-w-6xl space-y-8 px-6 lg:px-8">
        <div className="rounded-[2rem] border border-brand-gold/25 bg-slate-950/80 p-10 shadow-soft">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-brand-gold">Student dashboard</p>
              <h1 className="mt-4 text-3xl font-semibold text-brand-navy">Your learning progress and upcoming sessions</h1>
            </div>
            <div className="inline-flex rounded-full bg-brand-navy/5 px-5 py-3 text-sm font-semibold text-brand-navy">
              Active learner status
            </div>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <div className="rounded-[2rem] border border-brand-gold/25 bg-slate-950/80 p-6 shadow-sm">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Current course</p>
              <p className="mt-3 text-xl font-semibold text-white">Executive Learning Strategy</p>
              <p className="mt-2 text-slate-600">You are 72% through the module and on track to complete in 4 weeks.</p>
            </div>
            <div className="rounded-[2rem] border border-brand-gold/25 bg-slate-950/80 p-6 shadow-sm">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Next session</p>
              <p className="mt-3 text-xl font-semibold text-white">Live coaching workshop</p>
              <p className="mt-2 text-slate-600">30 April · 14:00 WIB · Virtual classroom</p>
            </div>
            <div className="rounded-[2rem] border border-brand-gold/25 bg-slate-950/80 p-6 shadow-sm">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Upcoming milestone</p>
              <p className="mt-3 text-xl font-semibold text-white">Capstone project review</p>
              <p className="mt-2 text-slate-600">Submit your final project and receive mentor feedback.</p>
            </div>
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-brand-gold/25 bg-slate-950/80 p-8 shadow-soft">
            <p className="text-sm uppercase tracking-[0.3em] text-brand-gold">Progress overview</p>
            <div className="mt-8 space-y-6">
              <div className="flex items-center justify-between rounded-3xl border border-brand-gold/25 bg-slate-950/80 p-4">
                <div>
                  <p className="font-semibold text-brand-navy">Course completion</p>
                  <p className="text-sm text-slate-600">72% complete</p>
                </div>
                <div className="h-4 w-40 overflow-hidden rounded-full bg-slate-200">
                  <div className="h-full w-[72%] rounded-full bg-brand-gold" />
                </div>
              </div>
              <div className="flex items-center justify-between rounded-3xl border border-brand-gold/25 bg-slate-950/80 p-4">
                <div>
                  <p className="font-semibold text-white">Assignments due</p>
                  <p className="text-sm text-slate-600">2 tasks remaining</p>
                </div>
                <span className="rounded-full bg-brand-navy/10 px-3 py-1 text-sm text-brand-navy">Due soon</span>
              </div>
            </div>
          </div>
          <div className="rounded-[2rem] border border-brand-gold/25 bg-slate-950/80 p-8 shadow-soft">
            <p className="text-sm uppercase tracking-[0.3em] text-brand-gold">Recommended</p>
            <div className="mt-8 space-y-5">
              <div className="rounded-3xl border border-brand-gold/25 bg-slate-950/80 p-5">
                <p className="font-semibold text-brand-navy">Advanced Learning Design</p>
                <p className="mt-2 text-sm text-slate-600">A focused module for developing professional training programs.</p>
              </div>
              <div className="rounded-3xl border border-brand-gold/25 bg-slate-950/80 p-5">
                <p className="font-semibold text-white">Publishing for educators</p>
                <p className="mt-2 text-sm text-slate-300">Content and book development tools to support your next launch.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage
