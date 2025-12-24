import React from 'react'

export default function KpiCard({ title, value, delta }: { title: string, value: string, delta?: string }) {
  return (
    <div className="card">
      <div className="text-sm text-slate-500">{title}</div>
      <div className="mt-2 flex items-baseline justify-between">
        <div className="text-2xl font-semibold">{value}</div>
        {delta && <div className="text-sm text-green-600">{delta}</div>}
      </div>
    </div>
  )
}
