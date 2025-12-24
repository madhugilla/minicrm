import { Invoice } from '../../types'

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000'

export async function generateInvoice(orderId: string): Promise<Invoice> {
  const res = await fetch(`${API_BASE}/api/invoices/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ orderId }),
  })
  if (!res.ok) throw new Error('Generate invoice failed')
  return res.json()
}

export async function getInvoice(id: string): Promise<Invoice> {
  const res = await fetch(`${API_BASE}/api/invoices/${id}`)
  if (!res.ok) throw new Error('Get invoice failed')
  return res.json()
}

export async function updateInvoiceStatus(id: string, status: string): Promise<void> {
  const res = await fetch(`${API_BASE}/api/invoices/${id}/status`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  })
  if (!res.ok) throw new Error('Update invoice status failed')
}
