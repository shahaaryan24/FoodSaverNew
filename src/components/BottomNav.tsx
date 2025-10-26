import { NavLink } from 'react-router-dom'
import { FaBox, FaChartPie, FaFire, FaHome, FaShoppingCart } from 'react-icons/fa'
const LinkBtn = ({ to, children }: any) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex flex-col items-center justify-center gap-1 px-3 py-2 text-xs ${isActive ? 'text-primary' : 'text-slate-600'}`
    }>
    {children}
  </NavLink>
)

export default function BottomNav() {
  return (
    <nav className="sticky bottom-0 border-t bg-white md:hidden">
      <div className="flex items-center justify-around h-14">
        <LinkBtn to="/"><FaHome className="w-6 h-6" /><span>Home</span></LinkBtn>
        <LinkBtn to="/inventory"><FaBox className="w-6 h-6" /><span>Inventory</span></LinkBtn>
        <LinkBtn to="/recipes"><FaFire className="w-6 h-6" /><span>Recipes</span></LinkBtn>
        <LinkBtn to="/insights"><FaChartPie className="w-6 h-6" /><span>Insights</span></LinkBtn>
        <LinkBtn to="/shopping-list"><FaShoppingCart className="w-6 h-6" /><span>List</span></LinkBtn>
      </div>
    </nav>
  )
}
