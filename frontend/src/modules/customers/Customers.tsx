import React, { useEffect, useMemo, useState } from 'react'
import { Customer } from '../../types'
import { listCustomers, createCustomer } from '../../services/api/customers'
import DataTable from '../../components/DataTable'
import Pagination from '../../components/Pagination'

const PAGE_SIZES = [5, 10, 20]

export default function Customers() {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)

  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(PAGE_SIZES[0])

  useEffect(() => { load() }, [])

  async function load() {
    try {
      const data = await listCustomers()
      setCustomers(data)
    } catch (e: any) {
      setError(e.message)
    }
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    try {
      await createCustomer({ name, email })
      setName('')
      setEmail('')
      await load()
    } catch (e: any) {
      setError(e.message)
    }
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return customers
    return customers.filter(c => (c.name || '').toLowerCase().includes(q) || (c.email || '').toLowerCase().includes(q))
  }, [customers, query])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  useEffect(() => { if (page > totalPages) setPage(1) }, [totalPages])

  const pageData = useMemo(() => {
    const start = (page - 1) * pageSize
    return filtered.slice(start, start + pageSize)
  }, [filtered, page, pageSize])

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-medium">Customers</h2>
        <div className="flex items-center gap-2">
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search customers..." className="px-3 py-2 border rounded bg-white" />
        </div>
      </div>

      <form onSubmit={submit} className="flex gap-2 mb-4">
        <input
          className="flex-1 px-3 py-2 border rounded-md bg-white"
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          className="flex-1 px-3 py-2 border rounded-md bg-white"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <button className="px-4 py-2 bg-blue-600 text-white rounded-md" type="submit">Create</button>
      </form>

      {error && <div className="text-red-600 mb-3">{error}</div>}

      <div className="card mb-4">
        <DataTable columns={[
          { key: 'name', header: 'Name', render: (r: Customer) => <div>
            <div className="font-semibold">{r.name}</div>
            <div className="text-sm text-slate-500">{r.email}</div>
          </div> },
          { key: 'created_at', header: 'Created', render: (r: Customer) => r.created_at ?? '-' },
          { key: 'actions', header: 'Actions', render: (r: Customer) => <button className="px-3 py-1 bg-emerald-600 text-white rounded-md text-sm">Create Order</button> }
        ]} data={pageData} />
        <div className="flex items-center justify-between mt-4">
          <div>
            <label className="text-sm text-slate-600">Page size: </label>
            <select value={pageSize} onChange={e => setPageSize(Number(e.target.value))} className="ml-2 border rounded px-2 py-1">
              {PAGE_SIZES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <Pagination page={page} totalPages={totalPages} onPage={p => setPage(p)} />
        </div>
      </div>
    </div>
  )
}

