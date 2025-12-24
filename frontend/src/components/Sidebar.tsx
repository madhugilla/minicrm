import React from 'react'
import { NavLink } from 'react-router-dom'

const items: Array<{ to: string; label: string }> = [
  { to: '/', label: 'Dashboard' },
  { to: '/customers', label: 'Customers' },
  { to: '/orders', label: 'Orders' },
  { to: '/invoices', label: 'Invoices' },
  { to: '/settings', label: 'Settings' },
]

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r p-4 flex flex-col justify-between min-h-screen hidden md:flex">
      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-md bg-blue-600 text-white flex items-center justify-center font-bold">MC</div>
          <div>
            <div className="text-lg font-semibold">MiniCRM</div>
            <div className="text-xs text-slate-500">Prototype</div>
          </div>
        </div>

        <nav className="flex flex-col gap-2">
          {items.map((i) => (
            <NavLink
              key={i.to}
              to={i.to}
              end
              className={({ isActive }) =>
                `${isActive ? 'font-semibold text-blue-600' : 'text-slate-700'} px-3 py-2 rounded-md hover:bg-slate-50`
              }
            >
              {i.label}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="text-xs text-slate-500">Built with ❤️ — demo only</div>
    </aside>
  )
}
