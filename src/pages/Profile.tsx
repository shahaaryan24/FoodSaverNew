import { Link } from 'react-router-dom'

export default function Profile() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <section className="p-6 bg-white border rounded-2xl shadow-soft flex flex-col md:flex-row md:items-center gap-6">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/70 to-primary/40 flex items-center justify-center text-2xl font-semibold text-white">
          JS
        </div>
        <div className="flex-1 space-y-2">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
            <div>
              <h1 className="text-2xl font-semibold">Jamie Summers</h1>
              <p className="text-slate-600">Saving groceries since March 2024</p>
            </div>
            <Link to="/settings" className="inline-flex items-center px-4 py-2 border rounded-xl hover:bg-slate-50">
              Edit profile
            </Link>
          </div>
          <div className="text-sm text-slate-600">jamie@example.com · Austin, TX</div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 bg-white border rounded-2xl shadow-soft">
          <div className="text-sm text-slate-500">Items saved from waste</div>
          <div className="mt-2 text-2xl font-semibold">128</div>
        </div>
        <div className="p-5 bg-white border rounded-2xl shadow-soft">
          <div className="text-sm text-slate-500">Current streak</div>
          <div className="mt-2 text-2xl font-semibold">6 weeks</div>
        </div>
        <div className="p-5 bg-white border rounded-2xl shadow-soft">
          <div className="text-sm text-slate-500">Favorite recipes cooked</div>
          <div className="mt-2 text-2xl font-semibold">24</div>
        </div>
      </section>

      <section className="p-6 bg-white border rounded-2xl shadow-soft space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Shopping & meal preferences</h2>
          <Link to="/settings" className="text-sm text-primary hover:underline">Update</Link>
        </div>
        <div className="grid gap-3 text-sm text-slate-600">
          <div className="flex items-center justify-between border rounded-xl px-4 py-3">
            <span>Preferred units</span>
            <span className="font-medium text-slate-900">US (cups, lbs)</span>
          </div>
          <div className="flex items-center justify-between border rounded-xl px-4 py-3">
            <span>Dietary preferences</span>
            <span className="font-medium text-slate-900">Vegetarian, nut-free</span>
          </div>
          <div className="flex items-center justify-between border rounded-xl px-4 py-3">
            <span>Favorite cuisine</span>
            <span className="font-medium text-slate-900">Mediterranean</span>
          </div>
        </div>
      </section>

      <section className="p-6 bg-white border rounded-2xl shadow-soft space-y-3">
        <h2 className="text-lg font-semibold">Recent activity</h2>
        <ul className="space-y-2 text-sm text-slate-600">
          <li className="flex items-center justify-between border rounded-xl px-4 py-3">
            <span>Marked strawberries as eaten</span>
            <span>2 days ago</span>
          </li>
          <li className="flex items-center justify-between border rounded-xl px-4 py-3">
            <span>Shared recipe “Summer Berry Crisp”</span>
            <span>5 days ago</span>
          </li>
          <li className="flex items-center justify-between border rounded-xl px-4 py-3">
            <span>Added reminder for fresh herbs</span>
            <span>1 week ago</span>
          </li>
        </ul>
      </section>
    </div>
  )
}
