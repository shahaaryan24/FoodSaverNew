import { useParams } from 'react-router-dom'
import { useStore } from '@/store'
import { formatDate } from '@/utils/date'

export default function ItemDetail() {
  const { id } = useParams()
  const item = useStore(s => s.items[id!])
  const lots = useStore(s => Object.values(s.lots).filter(l => l.itemId === id))
  const { consume, waste, extend, moveLocation, split } = useStore()

  if (!item) return <div className="text-slate-600">Item not found.</div>

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">{item.name}</h1>
        <select className="border rounded-xl px-2 py-1" onChange={e=>{ /* no-op header change here */}}>
          <option>{item.category || 'Uncategorized'}</option>
        </select>
      </div>

      <div className="p-4 border rounded-2xl bg-white shadow-soft">
        <table className="w-full text-sm">
          <thead className="text-left text-slate-600">
            <tr>
              <th className="py-2">Qty</th>
              <th>Unit</th>
              <th>Expiry</th>
              <th>Location</th>
              <th>Status</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {lots.map(l => (
              <tr key={l.id} className="border-t">
                <td className="py-2">{l.quantity}</td>
                <td>{l.unit || 'pcs'}</td>
                <td>{formatDate(l.expiryDate)}</td>
                <td>
                  <select className="border rounded px-1 py-0.5" value={l.location} onChange={e=>moveLocation(l.id, e.target.value)}>
                    <option value="pantry">pantry</option>
                    <option value="fridge">fridge</option>
                    <option value="freezer">freezer</option>
                  </select>
                </td>
                <td>{l.status}</td>
                <td className="text-right">
                  <div className="inline-flex gap-2">
                    <button className="px-2 py-1 border rounded" onClick={()=>consume(l.id, 1)}>Consume</button>
                    <button className="px-2 py-1 border rounded" onClick={()=>waste(l.id, 1)}>Waste</button>
                    <button className="px-2 py-1 border rounded" onClick={()=>extend(l.id, new Date(Date.now()+86400000).toISOString().slice(0,10))}>+1d</button>
                    <button className="px-2 py-1 border rounded" onClick={()=>split(l.id, 1)}>Split</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-4 border rounded-2xl bg-white shadow-soft">
        <h3 className="font-semibold mb-2">History</h3>
        <div className="text-slate-600">MVP placeholder timeline.</div>
      </div>
    </div>
  )
}
