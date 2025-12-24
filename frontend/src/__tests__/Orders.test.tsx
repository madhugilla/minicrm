import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import '@testing-library/jest-dom'
import Orders from '../modules/orders/Orders'
import * as ordersApi from '../services/api/orders'
import { vi } from 'vitest'

const mockOrder = {
  id: 'o-1',
  status: 'Pending',
  subtotal: 50,
  total: 55,
  items: [{ id: 'i1', product_name: 'P', quantity: 1, unit_price: 50 }]
}

describe('Orders page', () => {
  beforeEach(() => vi.restoreAllMocks())

  test('renders recent orders and loads order on click', async () => {
    vi.spyOn(ordersApi, 'listOrders').mockResolvedValue([mockOrder] as any)
    vi.spyOn(ordersApi, 'getOrder').mockResolvedValue(mockOrder as any)

    const { container } = render(<Orders />)

    await waitFor(() => expect(screen.getByText(/Recent Orders/i)).toBeTruthy())

    const link = screen.getByText(/o-1/i)
    fireEvent.click(link)

    await waitFor(() => expect(screen.getByText(/Subtotal:/i)).toBeTruthy())
    expect(container.querySelector('ul li')).toBeTruthy()
  })

  test('changes status', async () => {
    vi.spyOn(ordersApi, 'listOrders').mockResolvedValue([mockOrder] as any)
    vi.spyOn(ordersApi, 'getOrder').mockResolvedValue(mockOrder as any)
    const upd = vi.spyOn(ordersApi, 'updateOrderStatus').mockResolvedValue()

    render(<Orders />)
    await waitFor(() => expect(screen.getByText(/Recent Orders/i)).toBeTruthy())

    // load
    fireEvent.click(screen.getByText(/o-1/i))
    await waitFor(() => expect(screen.getByText(/Subtotal:/i)).toBeTruthy())

    const select = screen.getByRole('combobox')
    fireEvent.change(select, { target: { value: 'Shipped' } })

    await waitFor(() => expect(upd).toHaveBeenCalledWith('o-1', 'Shipped'))
  })
})
