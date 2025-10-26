export type StorageLocationKey = 'pantry' | 'fridge' | 'freezer' | string

export type Item = {
  id: string
  name: string
  category?: string
  brandSize?: string
  defaultLocation?: StorageLocationKey
}

export type LotStatus = 'ok' | 'expiring' | 'overdue' | 'frozen' | 'low'

export type Lot = {
  id: string
  itemId: string
  quantity: number
  unit?: string // g, ml, pcs
  location: StorageLocationKey // pantry|fridge|freezer|custom
  buyDate: string // ISO
  expiryDate?: string // ISO
  status?: LotStatus
  notes?: string
}

export type Recipe = {
  id: string
  title: string
  timeMins: number
  servings: number
  cuisine?: string
  ingredients: { name: string; qty?: string }[]
  thumbnail?: string
}
