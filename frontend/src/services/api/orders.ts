import { Order } from '../../types'

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000'

export async function createOrder(payload: Partial<Order>): Promise<Order> {
  const res = await fetch(`${API_BASE}/api/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error('Create order failed')
  return res.json()
}

export async function getOrder(id: string): Promise<Order> {
  const res = await fetch(`${API_BASE}/api/orders/${id}`)
  if (!res.ok) throw new Error('Get order failed')
  return res.json()
}

export async function listOrders(): Promise<Order[]> {
  const res = await fetch(`${API_BASE}/api/orders`)
  if (!res.ok) throw new Error('List orders failed')
  return res.json()
}

export async function updateOrderStatus(id: string, status: string): Promise<void> {
  const res = await fetch(`${API_BASE}/api/orders/${id}/status`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  })
  if (!res.ok) throw new Error('Update status failed')
}
