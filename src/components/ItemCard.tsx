import { Chip } from './Chips'
import { FaEllipsisH, FaMinus, FaTrash } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import { Lot, Item } from '@/types'
import { formatDate } from '@/utils/date'
import { useStore } from '@/store'

function statusChip(lot: Lot) {
  if (lot.location === 'freezer') return <Chip label="Frozen" tone="info" />
  if (lot.expiryDate) {
    const d = Math.ceil((new Date(lot.expiryDate).getTime() - Date.now()) / 86400000)
    if (d < 0) return <Chip label={`Expired ${Math.abs(d)}d`} tone="danger" />
    if (d <= 3) return <Chip label={`Expiring in ${d}d`} tone="warn" />
  }
  return null
}

export default function ItemCard({ item, lot }: { item: Item; lot: Lot }) {
  const nav = useNavigate()
  const consume = useStore(s => s.consume)
  const waste = useStore(s => s.waste)
  return (
    <div className="p-3 bg-white border rounded-xl shadow-soft flex items-center gap-3">
      <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center">🍽️</div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <button
            className="font-semibold truncate text-left"
            onClick={() => nav(`/item/${item.id}`)}
            title={item.name}
          >
            {item.name}
          </button>
          <Chip label={lot.location} />
          {statusChip(lot)}
        </div>
        <div className="text-sm text-slate-600">
          Qty {lot.quantity}{lot.unit ? ' ' + lot.unit : ''} • Buy {formatDate(lot.buyDate)} • {item.category || 'Uncategorized'}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={() => consume(lot.id, 1)} className="p-2 rounded-lg hover:bg-slate-100" title="Consume"><FaMinus className="w-5 h-5"/></button>
        <button onClick={() => waste(lot.id, 1)} className="p-2 rounded-lg hover:bg-slate-100" title="Waste"><FaTrash className="w-5 h-5"/></button>
        <button className="p-2 rounded-lg hover:bg-slate-100" title="More"><FaEllipsisH className="w-5 h-5"/></button>
      </div>
    </div>
  )
}
