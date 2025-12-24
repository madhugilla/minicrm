import React, { useState } from 'react'
import { getInvoice } from '../../services/api/invoices'
import { updateInvoiceStatus } from '../../services/api/invoices'

export default function Invoices() {
  const [id, setId] = useState('')
  const [invoice, setInvoice] = useState<any | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function load() {
    setError(null)
    setLoading(true)
    try {
      const inv = await getInvoice(id)
      setInvoice(inv)
    } catch (e: any) {
      setError(e.message)
      setInvoice(null)
    } finally {
      setLoading(false)
    }
  }

  async function mark(status: string) {
    if (!invoice) return
    setError(null)
    setLoading(true)
    try {
      await updateInvoiceStatus(invoice.id ?? invoice.Id, status)
      // reload invoice
      const inv = await getInvoice(invoice.id ?? invoice.Id)
      setInvoice(inv)
    } catch (e: any) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Invoices</h2>

      <div className="bg-white p-4 rounded shadow-sm max-w-2xl">
        <div className="flex gap-2 mb-3">
          <input className="border px-2 py-1 rounded flex-1" placeholder="Invoice ID" value={id} onChange={e => setId(e.target.value)} />
          <button className="bg-slate-700 text-white px-3 py-1 rounded" onClick={load} disabled={loading}>{loading ? 'Loading…' : 'Load'}</button>
        </div>

        {error && <div className="text-sm text-red-600 mb-2">{error}</div>}

        {invoice && (
          <div className="mt-2 space-y-2 text-sm">
            <div><strong>Id:</strong> {invoice.id ?? invoice.Id}</div>
            <div><strong>Number:</strong> {invoice.invoice_number}</div>
            <div><strong>Amount:</strong> {invoice.amount_due}</div>
            <div className="flex items-center gap-4">
              <div><strong>Status:</strong> {invoice.status}</div>
              <div>
                {invoice.status !== 'paid' ? (
                  <button className="px-3 py-1 bg-emerald-600 text-white rounded" onClick={() => mark('paid')}>Mark Paid</button>
                ) : (
                  <button className="px-3 py-1 bg-slate-300 text-slate-700 rounded" onClick={() => mark('unpaid')}>Mark Unpaid</button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
