import { Customer } from '../../types'

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000'

export async function listCustomers(): Promise<Customer[]> {
  const res = await fetch(`${API_BASE}/api/customers`)
  if (!res.ok) throw new Error('Failed to load customers')
  return res.json()
}

export async function createCustomer(payload: Partial<Customer>): Promise<Customer> {
  const res = await fetch(`${API_BASE}/api/customers`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'unknown' }))
    throw new Error(err.error ?? 'Create failed')
  }
  return res.json()
}
