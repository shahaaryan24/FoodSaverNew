export default function Insights() {
  return (
    <div className="space-y-4">
      <div className="grid md:grid-cols-3 gap-3">
        <div className="p-4 border rounded-2xl bg-white shadow-soft">
          <div className="text-sm text-slate-600">Consumed vs Wasted</div>
          <div className="mt-2 text-3xl font-semibold">80% vs 20%</div>
        </div>
        <div className="p-4 border rounded-2xl bg-white shadow-soft">
          <div className="text-sm text-slate-600">Top wasted categories</div>
          <ul className="mt-2 text-sm list-disc list-inside">
            <li>Produce</li>
            <li>Dairy</li>
            <li>Bakery</li>
          </ul>
        </div>
        <div className="p-4 border rounded-2xl bg-white shadow-soft">
          <div className="text-sm text-slate-600">Savings</div>
          <div className="mt-2 text-3xl font-semibold">$12.40</div>
        </div>
      </div>
      <div className="p-4 border rounded-2xl bg-white shadow-soft">
        <div className="text-sm text-slate-600">Freezer Age Map (placeholder)</div>
        <div className="grid grid-cols-6 gap-2 mt-2">
          {Array.from({length:18}).map((_,i)=>(
            <div key={i} className="h-8 rounded bg-slate-100"></div>
          ))}
        </div>
      </div>
    </div>
  )
}
