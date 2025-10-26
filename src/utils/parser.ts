/**
 * Very simple parser for Quick Add text/voice
 * Patterns:
 *  - "2x apples, pantry, exp in 10d"
 *  - "milk 1L fridge exp 2025-11-02"
 *  - "bread x1 exp Friday" (Friday not supported in MVP -> will surface error chip)
 */
export type ParsedField = {
  name: string
  quantity?: number
  unit?: string
  location?: string
  expiry?: string // ISO or relative
  errors?: string[]
}

function parseQuantityName(input: string) {
  // matches like "2x Greek yogurt", "x2 apples", "milk 1L" (keeps name, captures qty)
  const m = input.match(/^(\s*(\d+)\s*x\s*|x\s*(\d+)\s+)?(.+?)$/i)
  let quantity: number | undefined
  let name = input.trim()

  if (m) {
    const q1 = m[2] ? parseInt(m[2]) : undefined
    const q2 = m[3] ? parseInt(m[3]) : undefined
    quantity = q1 ?? q2
    name = m[4].trim()
  }
  // also handle trailing unit like "milk 1L"
  const mu = name.match(/(.+?)\s+(\d+)(g|kg|ml|l|L|pcs)$/i)
  let unit: string | undefined
  if (mu) {
    name = mu[1].trim()
    quantity = quantity ?? parseInt(mu[2])
    unit = mu[3]
  }
  return { name, quantity, unit }
}

export function parseQuickAdd(input: string): ParsedField {
  const parts = input.split(',').map(s => s.trim()).filter(Boolean)
  let head = parts.shift() || ''
  let location: string | undefined
  let expiry: string | undefined
  let errors: string[] = []

  // detect location tokens 'pantry|fridge|freezer' and expiry tokens 'exp ...'
  for (const p of parts) {
    if (/^(pantry|fridge|freezer)$/i.test(p)) {
      location = p.toLowerCase()
    } else if (/^exp\s+/i.test(p) || /^by\s+/i.test(p) || /^in\s+\d+d$/i.test(p)) {
      const val = p.replace(/^exp\s+/i, '').replace(/^by\s+/i, '').trim()
      if (/^in\s+\d+d$/i.test(p)) {
        expiry = p.toLowerCase() // store relative; UI can resolve later
      } else if (/^\d{4}-\d{2}-\d{2}$/.test(val)) {
        expiry = val
      } else {
        errors.push('Unrecognized date format')
      }
    }
  }

  const { name, quantity, unit } = parseQuantityName(head)
  if (!name) errors.push('Missing item name')

  return { name, quantity, unit, location, expiry, errors: errors.length ? errors : undefined }
}
