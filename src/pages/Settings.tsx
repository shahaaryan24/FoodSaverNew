export default function Settings() {
  return (
    <div className="space-y-4 max-w-2xl">
      <div className="p-4 border rounded-2xl bg-white shadow-soft">
        <h2 className="font-semibold mb-2">Profile</h2>
        <input className="border rounded-xl px-3 py-2 w-full" placeholder="Name (optional)" />
      </div>
      <div className="p-4 border rounded-2xl bg-white shadow-soft grid gap-3">
        <label className="flex items-center justify-between p-3 border rounded-xl">
          <span>Units</span>
          <select className="border rounded-lg px-2 py-1"><option>US</option><option>Metric</option></select>
        </label>
        <label className="flex items-center justify-between p-3 border rounded-xl">
          <span>Daily notification time</span>
          <select className="border rounded-lg px-2 py-1"><option>09:00</option><option>08:00</option><option>10:00</option></select>
        </label>
        <label className="flex items-center justify-between p-3 border rounded-xl">
          <span>Dietary prefs</span>
          <input className="border rounded-lg px-2 py-1" placeholder="e.g., vegetarian, nut-free" />
        </label>
      </div>
      <div className="p-4 border rounded-2xl bg-white shadow-soft">
        <h2 className="font-semibold mb-2">Categories & Shelf-life defaults</h2>
        <div className="text-sm text-slate-600">Simple editable table — placeholder.</div>
      </div>
    </div>
  )
}
