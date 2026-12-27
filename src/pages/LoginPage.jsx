import { Link } from 'react-router-dom'

function LoginPage() {
  return (
    <div className="min-h-[calc(100vh-96px)] bg-slate-950/10 py-20">
      <div className="mx-auto max-w-md rounded-[2rem] border border-brand-gold/25 bg-slate-950/80 p-10 shadow-soft">
        <div className="space-y-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">Student login</p>
          <h1 className="text-3xl font-semibold text-brand-navy">Access your learning dashboard.</h1>
          <p className="text-slate-600">Enter your credentials to continue learning, view assignments, and join live sessions.</p>
        </div>
        <form className="mt-10 space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700">Email</label>
            <input
              type="email"
              placeholder="name@example.com"
              className="mt-3 w-full rounded-3xl border border-brand-gold/25 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/30"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Password</label>
            <input
              type="password"
              placeholder="Enter password"
              className="mt-3 w-full rounded-3xl border border-brand-gold/25 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/30"
            />
          </div>
          <button className="inline-flex w-full items-center justify-center rounded-full bg-brand-navy px-6 py-3 text-sm font-semibold text-white shadow-soft hover:bg-slate-900">
            Login to dashboard
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">
          Need help? <Link to="/contact" className="font-semibold text-brand-navy underline">Contact support</Link>
        </p>
      </div>
    </div>
  )
}

export default LoginPage
