import React, { useState } from 'react'
import { createOrder } from '../../services/api/orders'
import { OrderItem } from '../../types'

export default function OrderForm({ customerId }: { customerId: string }) {
  const [items, setItems] = useState<OrderItem[]>([{ product_name: '', quantity: 1, unit_price: 0 }])
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  function updateItem(index: number, patch: Partial<OrderItem>) {
    setItems(prev => prev.map((it, i) => (i === index ? { ...it, ...patch } : it)))
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      await createOrder({ customer_id: customerId, items })
      // reload to keep behavior simple for now; guard against jsdom/navigation errors in tests
      try { window.location.reload() } catch { /* ignore in test env */ }
    } catch (e: any) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={submit} className="bg-white shadow-sm rounded p-4">
      <h3 className="text-lg font-medium mb-3">Create Order</h3>
      {items.map((it, i) => (
        <div key={i} className="grid grid-cols-12 gap-2 items-end mb-2">
          <div className="col-span-6">
            <label className="block text-sm text-slate-600">Product</label>
            <input className="mt-1 w-full border rounded px-2 py-1" placeholder="Product" value={it.product_name} onChange={e => updateItem(i, { product_name: e.target.value })} />
          </div>
          <div className="col-span-2">
            <label className="block text-sm text-slate-600">Qty</label>
            <input className="mt-1 w-full border rounded px-2 py-1" type="number" value={it.quantity} onChange={e => updateItem(i, { quantity: Number(e.target.value) })} />
          </div>
          <div className="col-span-3">
            <label className="block text-sm text-slate-600">Unit Price</label>
            <input className="mt-1 w-full border rounded px-2 py-1" type="number" value={it.unit_price} onChange={e => updateItem(i, { unit_price: Number(e.target.value) })} />
          </div>
          <div className="col-span-1">
            <button type="button" className="text-sm text-red-600" onClick={() => setItems(prev => prev.filter((_, idx) => idx !== i))}>×</button>
          </div>
        </div>
      ))}

      <div className="flex gap-2 mb-3">
        <button type="button" className="text-sm text-slate-700 px-3 py-1 border rounded" onClick={() => setItems(prev => [...prev, { product_name: '', quantity: 1, unit_price: 0 }])}>Add Item</button>
        <button type="submit" disabled={loading} className="ml-auto bg-blue-600 text-white px-3 py-1 rounded">
          {loading ? 'Creating…' : 'Create Order'}
        </button>
      </div>

      {error && <div className="text-sm text-red-600">{error}</div>}
    </form>
  )
}
