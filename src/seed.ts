import { useStore } from './store'

export function seedDemo() {
  const { addItemWithLot } = useStore.getState()
  if (Object.keys(useStore.getState().items).length > 0) return

  const now = new Date()
  const iso = (d: Date) => d.toISOString().slice(0,10)

  const milkId = crypto.randomUUID()
  addItemWithLot(
    { id: milkId, name: 'Milk', category: 'Dairy', defaultLocation: 'fridge' },
    { id: crypto.randomUUID(), itemId: milkId, quantity: 1, unit: 'L', location: 'fridge', buyDate: iso(now), expiryDate: iso(new Date(now.getTime()+2*86400000)) }
  )
  const breadId = crypto.randomUUID()
  addItemWithLot(
    { id: breadId, name: 'Bread', category: 'Bakery', defaultLocation: 'pantry' },
    { id: crypto.randomUUID(), itemId: breadId, quantity: 1, unit: 'pcs', location: 'pantry', buyDate: iso(now), expiryDate: iso(new Date(now.getTime()-1*86400000)) }
  )
}
