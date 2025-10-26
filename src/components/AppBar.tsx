import { Link, useLocation } from 'react-router-dom'
import { FaPlus, FaSearch } from 'react-icons/fa'

const titleMap: Record<string, { title: string; subtitle: string }> = {
  '/': { title: 'Home', subtitle: 'Product catalog & inventory' },
  '/dashboard': { title: 'Home', subtitle: 'Product catalog & inventory' },
  '/onboarding': { title: 'Welcome', subtitle: 'Reduce food waste with smarter kitchen habits' },
  '/login': { title: 'Login', subtitle: 'Access your FreshGuard account' },
  '/add': { title: 'Add item', subtitle: 'Capture new groceries before they go to waste' },
  '/inventory': { title: 'Inventory', subtitle: 'Stay on top of pantry, fridge, and freezer' },
  '/recipes': { title: 'Recipes', subtitle: 'Turn ingredients on hand into meals you’ll love' },
  '/shopping-list': { title: 'Shopping list', subtitle: 'Plan the next grocery run with confidence' },
  '/insights': { title: 'Insights', subtitle: 'See your impact week over week' },
  '/settings': { title: 'Settings', subtitle: 'Tune notifications, storage, and preferences' },
  '/price-compare': { title: 'Price compare', subtitle: 'Find the best deals across your favorite stores' },
  '/profile': { title: 'Profile', subtitle: 'Manage account details and preferences' }
}

export default function AppBar() {
  const location = useLocation()
  const path = location.pathname

  // Handle dynamic paths like /item/:id gracefully
  const fallback = { title: 'FreshGuard', subtitle: 'Reduce food waste with smarter kitchen habits' }
  const dynamicMatch =
    path.startsWith('/item/')
      ? { title: 'Item', subtitle: 'Details & actions' }
      : undefined

  const { title, subtitle } = titleMap[path] ?? dynamicMatch ?? fallback

  return (
    <header className="border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-5 md:px-10">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-primary/70">{subtitle}</p>
          <h1 className="mt-1 text-2xl font-semibold text-slate-900">{title}</h1>
        </div>

        <div className="flex items-center gap-3">
          <label className="hidden md:flex items-center gap-2 rounded-xl border bg-white px-4 py-2 text-sm text-slate-500 focus-within:ring-2 focus-within:ring-primary/30">
            <FaSearch className="h-4 w-4" />
            <input
              type="search"
              placeholder="Search items, recipes, or tags"
              className="w-52 border-0 bg-transparent text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none"
            />
          </label>

          <Link
            to="/add"
            className="hidden md:inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-primary/90"
          >
            <FaPlus className="h-3.5 w-3.5" />
            Add item
          </Link>

          <Link
            to="/profile"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary/80 to-primary/50 text-sm font-medium text-white"
            aria-label="Profile"
          >
            JS
          </Link>
        </div>
      </div>
    </header>
  )
}
