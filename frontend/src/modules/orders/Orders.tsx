import React, { useEffect, useState } from 'react'
import OrderForm from './OrderForm'
import { getOrder, listOrders, updateOrderStatus } from '../../services/api/orders'
import InvoiceList from '../invoices/InvoiceList'

export default function Orders() {
  const [orderId, setOrderId] = useState('')
  const [order, setOrder] = useState<any | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [recent, setRecent] = useState<any[]>([])

  async function load() {
    setError(null)
    try {
      const o = await getOrder(orderId)
      setOrder(o)
    } catch (e: any) {
      setError(e.message)
      setOrder(null)
    }
  }

  async function loadRecent() {
    try {
      const list = await listOrders()
      setRecent(list.reverse().slice(0, 10))
    } catch {
      // ignore for now
    }
  }

  useEffect(() => { loadRecent() }, [])

  async function changeStatus(id: string, status: string) {
    setError(null)
    try {
      await updateOrderStatus(id, status)
      await load()
      await loadRecent()
    } catch (e: any) {
      setError(e.message)
    }
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Orders</h2>

      <div className="mb-6">
        <OrderForm customerId={''} />
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 bg-white p-4 rounded shadow-sm">
          <h3 className="mb-3 text-lg">View Order</h3>
          <div className="flex gap-2 mb-3">
            <input className="border px-2 py-1 rounded flex-1" placeholder="Order ID" value={orderId} onChange={e => setOrderId(e.target.value)} />
            <button className="bg-slate-700 text-white px-3 py-1 rounded" onClick={load}>Load</button>
          </div>
          {error && <div className="text-sm text-red-600">{error}</div>}
          {order && (
            <div className="mt-2 space-y-2">
              <div><strong>Id:</strong> {order.id ?? order.Id}</div>
              <div className="flex items-center gap-4">
                <div><strong>Status:</strong> {order.status}</div>
                <div>
                  <select className="border rounded px-2 py-1" defaultValue={order.status} onChange={e => changeStatus(order.id ?? order.Id, e.target.value)}>
                    <option value="Pending">Pending</option>
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
              <div><strong>Subtotal:</strong> {order.subtotal}</div>
              <div><strong>Total:</strong> {order.total}</div>
              <h4 className="mt-3">Items</h4>
              <ul className="list-disc pl-6">
                {(order.items || order.Items || []).map((it: any) => (
                  <li key={it.id ?? it.Id}>{it.product_name ?? it.ProductName} — {it.quantity ?? it.Quantity} × {it.unit_price ?? it.UnitPrice}</li>
                ))}
              </ul>

              <div className="mt-4">
                <InvoiceList orderId={order.id ?? order.Id} />
              </div>
            </div>
          )}
        </div>

        <aside className="col-span-1">
          <div className="bg-white p-4 rounded shadow-sm">
            <h3 className="mb-3">Recent Orders</h3>
            <ul className="space-y-2 text-sm">
              {recent.map(o => (
                <li key={o.id ?? o.Id} className="flex items-center justify-between">
                  <div>
                    <button className="text-blue-600 underline" onClick={() => { setOrderId(o.id ?? o.Id); load() }}>{o.id ?? o.Id}</button>
                    <div className="text-slate-500 text-xs">{o.status}</div>
                  </div>
                  <div className="text-sm">{o.total}</div>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  )
}
