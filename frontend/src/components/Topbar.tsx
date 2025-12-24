import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Topbar() {
  const navigate = useNavigate()
  return (
    <header className="flex items-center justify-between bg-white border-b p-3 px-6 shadow-sm">
      <div className="flex items-center gap-4">
        <button className="md:hidden px-2 py-1 rounded-md">☰</button>
        <div className="text-lg font-semibold">MiniCRM</div>
        <div className="hidden md:block text-sm text-slate-500">· Demo</div>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative">
          <input className="hidden lg:block w-72 px-3 py-2 border rounded-md bg-slate-50 focus:outline-none focus:ring-1 focus:ring-blue-300" placeholder="Search... (press /)" />
          <div className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 hidden lg:block">🔍</div>
        </div>
        <button onClick={() => navigate('/customers')} className="px-3 py-2 bg-blue-600 text-white rounded-md shadow-sm hover:bg-blue-700">+ Create</button>
        <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-sm text-slate-600">JD</div>
      </div>
    </header>
  )
}
