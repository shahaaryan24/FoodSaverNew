import { Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'

import AppBar from '@/components/AppBar'
import BottomNav from '@/components/BottomNav'
import FAB from '@/components/FAB'
import SidebarNav from '@/components/SidebarNav'

import Dashboard from '@/pages/Dashboard'
import Onboarding from '@/pages/Onboarding'
import Add from '@/pages/Add'
import Inventory from '@/pages/Inventory'
import ItemDetail from '@/pages/ItemDetail'
import Recipes from '@/pages/Recipes'
import ShoppingList from '@/pages/ShoppingList'
import Insights from '@/pages/Insights'
import Settings from '@/pages/Settings'
import PriceCompare from '@/pages/PriceCompare'
import Login from '@/pages/Login'
import Profile from '@/pages/Profile'

import { seedDemo } from '@/seed'

export default function App() {
  const location = useLocation()

  const hideShell =
    location.pathname.startsWith('/onboarding') ||
    location.pathname.startsWith('/login')

  const hideFAB = hideShell

  useEffect(() => {
    seedDemo()
  }, [])

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex min-h-screen">
        {!hideShell && <SidebarNav />}

        <div className="flex-1 flex flex-col">
          {!hideShell && <AppBar />}

          <main
            className={`flex-1 w-full ${
              hideShell
                ? 'max-w-3xl mx-auto px-4 py-8'
                : 'mx-auto w-full max-w-6xl px-4 py-6 md:px-10'
            }`}
          >
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/onboarding" element={<Onboarding />} />
              <Route path="/login" element={<Login />} />
              <Route path="/add" element={<Add />} />
              <Route path="/inventory" element={<Inventory />} />
              <Route path="/item/:id" element={<ItemDetail />} />
              <Route path="/recipes" element={<Recipes />} />
              <Route path="/shopping-list" element={<ShoppingList />} />
              <Route path="/insights" element={<Insights />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/price-compare" element={<PriceCompare />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </main>
        </div>
      </div>

      {!hideShell && <BottomNav />}
      {!hideFAB && <FAB />}
    </div>
  )
}
