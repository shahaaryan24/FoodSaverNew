import { useState } from 'react'
import { FaMicrophone, FaPlus } from 'react-icons/fa'
import { Link } from 'react-router-dom'

export default function FAB() {
  const [open, setOpen] = useState(false)
  return (
    <div className="fixed bottom-20 right-6 md:bottom-8 md:right-8">
      <div className="relative">
        {open && (
          <div className="absolute bottom-16 right-0 flex flex-col gap-2">
            <Link to="/add?mode=text" className="px-3 py-2 rounded-xl shadow-soft border bg-white hover:bg-slate-50">
              Text Add
            </Link>
            <Link to="/add?mode=voice" className="px-3 py-2 rounded-xl shadow-soft border bg-white hover:bg-slate-50 flex items-center gap-2">
              <FaMicrophone className="w-4 h-4" /> Voice Add
            </Link>
          </div>
        )}
        <button
          onClick={() => setOpen(v => !v)}
          className="rounded-full w-14 h-14 bg-primary text-white shadow-lg flex items-center justify-center hover:opacity-90"
          aria-label="Add Item"
        >
          <FaPlus className="w-7 h-7" />
        </button>
      </div>
    </div>
  )
}
