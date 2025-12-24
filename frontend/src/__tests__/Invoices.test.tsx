import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import '@testing-library/jest-dom'
import Invoices from '../modules/invoices/Invoices'
import * as invoicesApi from '../services/api/invoices'
import { vi } from 'vitest'

const mockInv = { id: 'inv-1', invoice_number: 'INV-001', amount_due: 123, status: 'Paid' }

describe('Invoices page', () => {
  beforeEach(() => vi.restoreAllMocks())

  test('loads invoice by id', async () => {
    vi.spyOn(invoicesApi, 'getInvoice').mockResolvedValue(mockInv as any)

    render(<Invoices />)

    const input = screen.getByPlaceholderText(/Invoice ID/i)
    fireEvent.change(input, { target: { value: 'inv-1' } })

    const btn = screen.getByText(/Load/i)
    fireEvent.click(btn)

    await waitFor(() => expect(screen.getByText(/Number:/i)).toBeTruthy())
    expect(screen.getByText(/INV-001/i)).toBeTruthy()
  })
})
