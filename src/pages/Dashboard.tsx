import { useMemo } from 'react'
import { useStore } from '@/store'
import { Link } from 'react-router-dom'
import { daysUntil } from '@/utils/date'

type ExpiringPreview = {
  id: string
  name: string
  location: string
  daysRemaining: number
}

const placeholderExpiring: ExpiringPreview[] = [
  { id: 'placeholder-1', name: 'Yogurt', location: 'Fridge', daysRemaining: 3 },
  { id: 'placeholder-2', name: 'Spinach', location: 'Fridge', daysRemaining: 1 },
  { id: 'placeholder-3', name: 'Bread', location: 'Pantry', daysRemaining: 4 }
]

const recipePlaceholders = [
  { id: 'recipe-1', title: 'Tomato Spinach Pasta', tag: 'Vegetarian', time: '20 min', match: '92% match' },
  { id: 'recipe-2', title: 'Greek Yogurt Parfait', tag: 'Breakfast', time: '10 min', match: '87% match' },
  { id: 'recipe-3', title: 'Chicken Stir Fry', tag: 'Dinner', time: '25 min', match: '81% match' }
]

function formatDays(daysRemaining: number) {
  if (!Number.isFinite(daysRemaining)) return '—'
  if (daysRemaining <= 0) return 'Today'
  if (daysRemaining === 1) return '1 day'
  return `${daysRemaining} days`
}

export default function Dashboard() {
  const lots = useStore(s => Object.values(s.lots))
  const items = useStore(s => s.items)

  const { expiringSoon } = useMemo(() => {
    const expiringSoon = lots
      .filter(l => l.status === 'expiring' || l.status === 'overdue')
      .sort((a, b) => (daysUntil(a.expiryDate) ?? 0) - (daysUntil(b.expiryDate) ?? 0))
    return { expiringSoon }
  }, [lots])

  const expiringCards: ExpiringPreview[] = expiringSoon.slice(0, 3).map(lot => ({
    id: lot.id,
    name: items[lot.itemId]?.name || 'Unknown item',
    location: lot.location,
    daysRemaining: daysUntil(lot.expiryDate)
  }))

  let i = 0
  while (expiringCards.length < 3) {
    expiringCards.push(placeholderExpiring[i])
    i += 1
  }

  const expiringCount = expiringSoon.length || placeholderExpiring.length

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl border border-rose-100 bg-white p-6 shadow-sm">
          <div className="text-sm font-semibold uppercase tracking-wide text-rose-500">Expiring soon</div>
          <div className="mt-4 flex items-end justify-between">
            <div>
              <div className="text-4xl font-semibold text-slate-900">{expiringCount} items</div>
              <p className="mt-2 text-sm text-slate-500">Review and plan to use them before they spoil.</p>
            </div>
            <Link
              to="/inventory?filter=expiring"
              className="rounded-xl bg-rose-500 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-rose-600"
            >
              See list
            </Link>
          </div>
        </div>
        <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm">
          <div className="text-sm font-semibold uppercase tracking-wide text-emerald-500">This week</div>
          <div className="mt-4 flex items-end justify-between">
            <div>
              <div className="text-4xl font-semibold text-slate-900">12 used, 2 wasted</div>
              <p className="mt-2 text-sm text-slate-500">Great job! You saved $18 compared to last week.</p>
            </div>
            <Link
              to="/insights"
              className="rounded-xl border border-emerald-200 px-4 py-2 text-sm font-medium text-emerald-600 transition hover:bg-emerald-50"
            >
              View insights
            </Link>
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <section className="rounded-3xl border bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Expiring in next 3 days</h2>
              <p className="text-sm text-slate-500">Use them first to keep your streak going.</p>
            </div>
            <Link to="/inventory?filter=expiring" className="text-sm font-medium text-primary hover:underline">
              Manage
            </Link>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {expiringCards.map(card => {
              const badgeClass = card.daysRemaining <= 1 ? 'bg-rose-100 text-rose-600' : 'bg-amber-100 text-amber-600'
              const storageClass = card.location === 'freezer'
                ? 'bg-sky-100 text-sky-700'
                : card.location === 'fridge'
                  ? 'bg-emerald-100 text-emerald-600'
                  : 'bg-slate-100 text-slate-600'
              const prettyLocation = card.location.charAt(0).toUpperCase() + card.location.slice(1)
              return (
                <div key={card.id} className="rounded-2xl border border-slate-100 p-4 shadow-sm">
                  <div className="text-sm font-semibold text-slate-900">{card.name}</div>
                  <div className="mt-3 flex items-center gap-2 text-xs font-medium">
                    <span className={`rounded-full px-3 py-1 ${storageClass}`}>{prettyLocation}</span>
                    <span className={`rounded-full px-3 py-1 ${badgeClass}`}>{formatDays(card.daysRemaining)}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <section className="rounded-3xl border bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 text-white shadow-sm">
          <h2 className="text-lg font-semibold">What can I cook?</h2>
          <p className="mt-3 text-sm text-slate-200">
            Turn soon-to-expire ingredients into dinners. Get smart recipe suggestions that match your inventory.
          </p>
          <Link
            to="/recipes"
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-100"
          >
            Discover recipes
          </Link>
        </section>
      </div>

      <section className="space-y-4">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Quick recipes using your items</h2>
            <p className="text-sm text-slate-500">Curated for what is already in stock.</p>
          </div>
          <Link to="/recipes" className="text-sm font-medium text-primary hover:underline">
            View all recipes
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {recipePlaceholders.map(recipe => (
            <article key={recipe.id} className="rounded-3xl border bg-white p-5 shadow-sm transition hover:shadow-md">
              <div className="h-28 rounded-2xl bg-slate-100"></div>
              <div className="mt-4 flex flex-col gap-2">
                <h3 className="text-base font-semibold text-slate-900">{recipe.title}</h3>
                <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                  <span>{recipe.tag}</span>
                  <span>{recipe.time}</span>
                </div>
                <div className="text-sm font-medium text-primary/80">{recipe.match}</div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
