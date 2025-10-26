import { useEffect, useMemo, useState } from 'react'
import { useStore } from '@/store'
import { Recipe } from '@/types'
import { Link } from 'react-router-dom'

const seed: Recipe[] = [
  { id: 'r1', title: 'Pasta with Yogurt Sauce', timeMins: 20, servings: 2, cuisine: 'Italian', ingredients: [{name:'pasta'},{name:'yogurt'},{name:'garlic'}] },
  { id: 'r2', title: 'Veggie Stir-fry', timeMins: 15, servings: 2, cuisine: 'Asian', ingredients: [{name:'carrot'},{name:'broccoli'},{name:'soy sauce'}] },
  { id: 'r3', title: 'Omelette', timeMins: 10, servings: 1, cuisine: 'French', ingredients: [{name:'eggs'},{name:'milk'},{name:'cheese'}] },
  { id: 'r4', title: 'Tomato Soup', timeMins: 25, servings: 3, cuisine: 'American', ingredients: [{name:'tomato'},{name:'onion'},{name:'cream'}] },
  { id: 'r5', title: 'Greek Salad', timeMins: 10, servings: 2, cuisine: 'Greek', ingredients: [{name:'cucumber'},{name:'tomato'},{name:'feta'}] }
]

export default function Recipes() {
  const { seedRecipes } = useStore()
  const items = useStore(s => s.items)
  const lots = useStore(s => Object.values(s.lots))
  const recipes = useStore(s => s.recipes)
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (recipes.length === 0) seedRecipes(seed)
  }, [recipes.length, seedRecipes])

  const onHandNames = useMemo(() => {
    const set = new Set<string>()
    for (const lot of lots) {
      const item = items[lot.itemId]
      if (item) set.add(item.name.toLowerCase())
    }
    return set
  }, [lots, items])

  function matchScore(r: Recipe) {
    const total = r.ingredients.length
    const matched = r.ingredients.filter(i => onHandNames.has(i.name.toLowerCase())).length
    return Math.round((matched / total) * 100)
  }

  const list = useMemo(() => {
    const q = query.toLowerCase()
    return recipes
      .filter(r => !q || r.title.toLowerCase().includes(q) || (r.cuisine||'').toLowerCase().includes(q))
      .map(r => ({ ...r, score: matchScore(r) }))
      .sort((a,b) => b.score - a.score)
  }, [recipes, query])

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <input className="border rounded-xl px-3 py-2 w-full" placeholder="I want to eat..." value={query} onChange={e=>setQuery(e.target.value)} />
        <button className="px-3 py-2 border rounded-xl">What can I cook?</button>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        {list.map(r => (
          <div key={r.id} className="p-4 border rounded-2xl bg-white shadow-soft">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">{r.title}</h3>
              <span className="text-sm text-slate-600">{r.timeMins} mins • {r.servings} servings</span>
            </div>
            <div className="mt-2">
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-2 bg-primary" style={{ width: `${(r as any).score}%` }} />
              </div>
              <div className="text-xs text-slate-600 mt-1">Ingredients on hand: {(r as any).score}%</div>
            </div>
            <div className="mt-3 flex gap-2">
              <Link to="#" className="px-3 py-1.5 border rounded-lg">View</Link>
              <button className="px-3 py-1.5 border rounded-lg">Add missing to List</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
