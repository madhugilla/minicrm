import React, { useState } from 'react'
import { generateInvoice } from '../../services/api/invoices'

export default function InvoiceList({ orderId }: { orderId: string }) {
  const [invoice, setInvoice] = useState<any | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function create() {
    setError(null)
    setLoading(true)
    try {
      const inv = await generateInvoice(orderId)
      setInvoice(inv)
    } catch (e: any) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white shadow-sm rounded p-4">
      <h3 className="text-md font-medium mb-2">Invoice</h3>
      <div className="flex items-center gap-2 mb-3">
        <button className="bg-green-600 text-white px-3 py-1 rounded" onClick={create} disabled={loading || !orderId}>
          {loading ? 'Generating…' : 'Generate Invoice'}
        </button>
        {!orderId && <div className="text-sm text-slate-500">Provide an order to generate an invoice.</div>}
      </div>
      {error && <div className="text-sm text-red-600 mb-2">{error}</div>}
      {invoice && (
        <div className="space-y-1 text-sm">
          <div><strong>Number:</strong> {invoice.invoice_number}</div>
          <div><strong>Amount:</strong> {invoice.amount_due}</div>
          <div><strong>Status:</strong> {invoice.status}</div>
        </div>
      )}
    </div>
  )
}
