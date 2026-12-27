import SectionHeader from '../components/SectionHeader'

function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24 lg:px-8">
      <SectionHeader
        title="Contact our admissions and partnerships team"
        description="Get a tailored consultation for programs, publishing, training, or joining our distance learning community."
      />
      <div className="mt-16 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="rounded-[2rem] border border-brand-gold/25 bg-slate-950/80 p-10 shadow-soft">
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700">Name</label>
              <input
                type="text"
                placeholder="Your full name"
                className="mt-3 w-full rounded-3xl border border-brand-gold/25 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/30"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Email</label>
              <input
                type="email"
                placeholder="name@example.com"
                className="mt-3 w-full rounded-3xl border border-brand-gold/25 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/30"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Message</label>
              <textarea
                rows="5"
                placeholder="Tell us about your goals or partnership interest"
                className="mt-3 w-full rounded-3xl border border-brand-gold/25 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/30"
              />
            </div>
            <button className="inline-flex w-full items-center justify-center rounded-full bg-brand-navy px-6 py-3 text-sm font-semibold text-white shadow-soft hover:bg-slate-900">
              Submit inquiry
            </button>
          </form>
        </div>
        <div className="space-y-8 rounded-[2rem] border border-brand-gold/25 bg-slate-950/70 p-10 shadow-soft">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-brand-gold">Office</p>
            <p className="mt-4 text-2xl font-semibold text-brand-navy">Jakarta, Indonesia</p>
            <p className="mt-3 text-slate-600">Empowering learners with modern online degree programs, executive coaching, and learning publications.</p>
          </div>
          <div className="grid gap-4 text-slate-600">
            <div>
              <p className="font-semibold text-brand-navy">Email</p>
              <p>contact@libertusuniversity.id</p>
            </div>
            <div>
              <p className="font-semibold text-brand-navy">Phone</p>
              <p>+62 21 5558 1234</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactPage
