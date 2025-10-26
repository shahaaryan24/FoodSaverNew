import { NavLink } from 'react-router-dom'
import { FaBox, FaClipboardList, FaFire, FaHome } from 'react-icons/fa'

const navLinks = [
  { to: '/', label: 'Home', icon: FaHome },
  { to: '/inventory', label: 'Inventory', icon: FaBox },
  { to: '/recipes', label: 'Recipes', icon: FaFire },
  { to: '/shopping-list', label: 'Shopping List', icon: FaClipboardList }
]

export default function SidebarNav() {
  return (
    <aside className="hidden md:flex md:flex-col md:justify-between w-60 min-h-screen border-r bg-white/80 backdrop-blur">
      <div className="px-6 py-6">
        <div className="text-2xl font-semibold text-slate-900">Fresh<span className="text-primary">Guard</span></div>
        <p className="mt-2 text-sm text-slate-500">Keep track of your pantry and waste less food.</p>
        <nav className="mt-8 space-y-1">
          {navLinks.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-xl transition ${
                  isActive ? 'bg-primary/10 text-primary font-medium' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`
              }
              end={to === '/'}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="px-6 py-6 text-sm text-slate-500">
        <p className="font-medium text-slate-700">Storage tips</p>
        <p className="mt-1 leading-relaxed">Use clear bins and labels to keep ingredients visible. Frozen foods last longest when vacuum sealed.</p>
      </div>
    </aside>
  )
}
