import { useNavigate } from 'react-router-dom'

export default function Onboarding() {
  const nav = useNavigate()
  return (
    <div className="max-w-xl mx-auto space-y-6">
      <section className="p-6 bg-white border rounded-2xl shadow-soft">
        <h1 className="text-2xl font-semibold mb-2">Cut food waste. Cook smarter.</h1>
        <p className="text-slate-700">Track groceries, get alerts before expiry, and see meal ideas based on what you have.</p>
        <button className="mt-4 px-4 py-2 bg-primary text-white rounded-xl" onClick={()=>nav('/onboarding/step2')}>Get Started</button>
      </section>

      <section className="p-6 bg-white border rounded-2xl shadow-soft">
        <h2 className="font-semibold">Quick Setup</h2>
        <div className="mt-3 grid grid-cols-1 gap-3">
          <label className="flex items-center justify-between p-3 border rounded-xl">
            <span>Units</span>
            <select className="border rounded-lg px-2 py-1"><option>US</option><option>Metric</option></select>
          </label>
          <label className="flex items-center justify-between p-3 border rounded-xl">
            <span>Locations</span>
            <span>Pantry, Fridge, Freezer</span>
          </label>
          <label className="flex items-center justify-between p-3 border rounded-xl">
            <span>Daily Alert</span>
            <select className="border rounded-lg px-2 py-1">
              <option>09:00</option><option>08:00</option><option>10:00</option>
            </select>
          </label>
        </div>
        <div className="mt-4 flex gap-2">
          <button className="px-4 py-2 bg-primary text-white rounded-xl" onClick={()=>nav('/add')}>Start adding items</button>
          <button className="px-4 py-2 border rounded-xl" onClick={()=>nav('/')}>Skip</button>
        </div>
      </section>
    </div>
  )
}
