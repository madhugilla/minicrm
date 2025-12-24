import React from 'react'
import KpiCard from '../components/KpiCard'

export default function Dashboard() {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-semibold">Dashboard</h2>
        <p className="text-sm text-slate-500">Overview of recent activity</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <KpiCard title="MRR" value="$4,320" delta="+6%" />
        <KpiCard title="Open Orders" value="12" delta="-2%" />
        <KpiCard title="Avg Order" value="$120.40" delta="+1.2%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card">
          <h3 className="text-lg font-medium mb-3">Recent Orders</h3>
          <div className="text-sm text-slate-500">Table placeholder</div>
        </div>
        <div className="card">
          <h3 className="text-lg font-medium mb-3">Activity</h3>
          <div className="text-sm text-slate-500">Activity feed placeholder</div>
        </div>
      </div>
    </div>
  )
}
