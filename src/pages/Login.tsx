import { Link } from 'react-router-dom'

export default function Login() {
  return (
    <div className="max-w-lg mx-auto space-y-6">
      <section className="p-6 bg-white border rounded-2xl shadow-soft text-center space-y-3">
        <h1 className="text-2xl font-semibold">Welcome back</h1>
        <p className="text-slate-600">Sign in to keep tracking your groceries and reduce food waste.</p>
        <button className="w-full py-2 border rounded-xl font-medium hover:bg-slate-50 transition">Continue with Google</button>
      </section>

      <section className="p-6 bg-white border rounded-2xl shadow-soft space-y-4">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-left" htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/40"
            placeholder="you@example.com"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-medium text-left" htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/40"
            placeholder="••••••••"
          />
        </div>
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="rounded border" />
            <span>Remember me</span>
          </label>
          <button className="text-primary hover:underline">Forgot password?</button>
        </div>
        <button className="w-full py-2 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition">
          Sign in
        </button>
        <p className="text-sm text-slate-600 text-center">
          Don&apos;t have an account?{' '}
          <Link to="/onboarding" className="text-primary hover:underline">
            Get started
          </Link>
        </p>
      </section>
    </div>
  )
}
