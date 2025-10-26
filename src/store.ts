import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Item, Lot, Recipe } from './types'
import { daysUntil } from './utils/date'

type State = {
  items: Record<string, Item>
  lots: Record<string, Lot>
  recipes: Recipe[]
  settings: {
    units: 'US' | 'Metric'
    notificationTime: string // '09:00'
    diet: string[]
    locations: string[]
  }
}

type Actions = {
  addItemWithLot: (item: Item, lot: Lot) => void
  consume: (lotId: string, qty: number) => void
  waste: (lotId: string, qty: number, reason?: string) => void
  extend: (lotId: string, newDateISO: string) => void
  moveLocation: (lotId: string, loc: string) => void
  split: (lotId: string, newQty: number, newExpiryISO?: string) => void
  seedRecipes: (recipes: Recipe[]) => void
}

function computeStatus(lot: Lot): Lot['status'] {
  if (lot.location === 'freezer') return 'frozen'
  if (lot.quantity <= 1) return 'low'
  if (lot.expiryDate) {
    const d = daysUntil(lot.expiryDate)
    if (d < 0) return 'overdue'
    if (d <= 3) return 'expiring'
  }
  return 'ok'
}

export const useStore = create<State & Actions>()(persist(
  (set, get) => ({
    items: {},
    lots: {},
    recipes: [],
    settings: {
      units: 'US',
      notificationTime: '09:00',
      diet: [],
      locations: ['pantry', 'fridge', 'freezer']
    },
    addItemWithLot: (item, lot) => set(state => {
      const items = { ...state.items, [item.id]: item }
      const newLot = { ...lot, status: computeStatus(lot) }
      const lots = { ...state.lots, [lot.id]: newLot }
      return { items, lots }
    }),
    consume: (lotId, qty) => set(state => {
      const lot = state.lots[lotId]
      if (!lot) return {}
      const newQty = Math.max(0, (lot.quantity ?? 0) - qty)
      const updated = { ...lot, quantity: newQty }
      updated.status = computeStatus(updated)
      const lots = { ...state.lots, [lotId]: updated }
      return { lots }
    }),
    waste: (lotId, qty) => set(state => {
      const lot = state.lots[lotId]
      if (!lot) return {}
      const newQty = Math.max(0, (lot.quantity ?? 0) - qty)
      const updated = { ...lot, quantity: newQty }
      updated.status = computeStatus(updated)
      const lots = { ...state.lots, [lotId]: updated }
      return { lots }
    }),
    extend: (lotId, newDateISO) => set(state => {
      const lot = state.lots[lotId]
      if (!lot) return {}
      const updated = { ...lot, expiryDate: newDateISO }
      updated.status = computeStatus(updated)
      return { lots: { ...state.lots, [lotId]: updated } }
    }),
    moveLocation: (lotId, loc) => set(state => {
      const lot = state.lots[lotId]
      if (!lot) return {}
      const updated = { ...lot, location: loc }
      updated.status = computeStatus(updated)
      return { lots: { ...state.lots, [lotId]: updated } }
    }),
    split: (lotId, newQty, newExpiryISO) => set(state => {
      const lot = state.lots[lotId]
      if (!lot) return {}
      const remaining = { ...lot, quantity: Math.max(0, lot.quantity - newQty) }
      const newId = crypto.randomUUID()
      const splitLot: Lot = {
        ...lot,
        id: newId,
        quantity: newQty,
        expiryDate: newExpiryISO ?? lot.expiryDate
      }
      remaining.status = computeStatus(remaining)
      splitLot.status = computeStatus(splitLot)
      const lots = { ...state.lots, [lotId]: remaining, [newId]: splitLot }
      return { lots }
    }),
    seedRecipes: (recipes) => set({ recipes })
  }),
  { name: 'foodsaver-ui' }
))
