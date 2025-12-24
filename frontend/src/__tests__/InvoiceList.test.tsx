import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import '@testing-library/jest-dom'
import InvoiceList from '../modules/invoices/InvoiceList'
import * as invoicesApi from '../services/api/invoices'
import { vi } from 'vitest'

describe('InvoiceList', () => {
  beforeEach(() => vi.restoreAllMocks())

  test('generates invoice and displays it', async () => {
    const fake = { id: 'inv-1', invoice_number: 'INV-001', amount_due: 100, status: 'Pending' }
    vi.spyOn(invoicesApi, 'generateInvoice').mockResolvedValue(fake as any)

    render(<InvoiceList orderId="order-1" />)

    const btn = screen.getByText(/Generate Invoice/i)
    fireEvent.click(btn)

    await waitFor(() => expect(screen.getByText(/Number:/i)).toBeTruthy())
    expect(screen.getByText(/INV-001/i)).toBeTruthy()
  })
})
