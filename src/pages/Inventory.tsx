import { useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useStore } from '@/store'
import ItemCard from '@/components/ItemCard'
import { Item, Lot } from '@/types'

export default function Inventory() {
  const items = useStore(s => s.items)
  const lots = useStore(s => Object.values(s.lots))
  const [groupBy, setGroupBy] = useState<'location'|'category'|'expiry'>('location')
  const [filter, setFilter] = useState<'all'|'expiring'|'overdue'|'low'|'frozen'>('all')
  const location = useLocation()
  const params = new URLSearchParams(location.search)
  const queryFilter = params.get('filter') as any
  const effectiveFilter = queryFilter || filter

  const filtered = useMemo(() => {
    return lots.filter(l => {
      if (effectiveFilter === 'all' || !effectiveFilter) return true
      return l.status === effectiveFilter
    })
  }, [lots, effectiveFilter])

  const grouped = useMemo(() => {
    const map = new Map<string, { item: Item, lot: Lot }[]>()
    for (const lot of filtered) {
      const item = items[lot.itemId]
      const key =
        groupBy === 'location' ? lot.location :
        groupBy === 'category' ? (item.category || 'Uncategorized') :
        (lot.expiryDate || 'No expiry')
      const arr = map.get(key) || []
      arr.push({ item, lot })
      map.set(key, arr)
    }
    return Array.from(map.entries())
  }, [filtered, groupBy, items])

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <input placeholder="Search" className="border rounded-xl px-3 py-2" />
        <div className="ml-auto flex gap-2">
          <select className="border rounded-xl px-2 py-1" value={groupBy} onChange={e=>setGroupBy(e.target.value as any)}>
            <option value="location">Group: Location</option>
            <option value="category">Group: Category</option>
            <option value="expiry">Group: Expiry</option>
          </select>
          <select className="border rounded-xl px-2 py-1" value={filter} onChange={e=>setFilter(e.target.value as any)}>
            <option value="all">All</option>
            <option value="expiring">Expiring ≤3d</option>
            <option value="overdue">Overdue</option>
            <option value="low">Low qty</option>
            <option value="frozen">Frozen</option>
          </select>
        </div>
      </div>

      {grouped.length === 0 && (
        <div className="p-6 border rounded-2xl bg-white shadow-soft text-slate-600">
          No items yet. Try: <code>2x milk, fridge, exp 2025-11-02</code>
        </div>
      )}

      <div className="space-y-6">
        {grouped.map(([section, arr]) => (
          <section key={section}>
            <h3 className="text-sm font-semibold text-slate-600 mb-2">{section}</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {arr.map(({item, lot}) => <ItemCard key={lot.id} item={item} lot={lot} />)}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
