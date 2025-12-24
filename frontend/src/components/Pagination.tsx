import React from 'react'

export default function Pagination({ page, totalPages, onPage }: { page: number, totalPages: number, onPage: (p: number) => void }) {
  if (totalPages <= 1) return null
  const pages = []
  for (let i = 1; i <= totalPages; i++) pages.push(i)
  return (
    <div className="flex items-center justify-end gap-2 mt-4">
      <button className="px-2 py-1 border rounded" disabled={page === 1} onClick={() => onPage(page - 1)}>Prev</button>
      {pages.map(p => (
        <button key={p} onClick={() => onPage(p)} className={`px-3 py-1 rounded ${p === page ? 'bg-slate-800 text-white' : 'bg-white border'}`}>{p}</button>
      ))}
      <button className="px-2 py-1 border rounded" disabled={page === totalPages} onClick={() => onPage(page + 1)}>Next</button>
    </div>
  )
}
