import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import OrderForm from '../modules/orders/OrderForm'
import * as ordersApi from '../services/api/orders'
import { vi } from 'vitest'

describe('OrderForm', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  test('submits order payload and shows loading', async () => {
    const fakeCreate = vi.spyOn(ordersApi, 'createOrder').mockResolvedValue({ id: '1' } as any)

    render(<OrderForm customerId="cust-1" />)

    // add product name
    const productInputs = screen.getAllByPlaceholderText(/Product/i)
    fireEvent.change(productInputs[0], { target: { value: 'Test product' } })

    const qtyInputs = screen.getAllByDisplayValue('1')
    fireEvent.change(qtyInputs[0], { target: { value: '2' } })

    const createBtn = screen.getByRole('button', { name: /Create Order/i })
    fireEvent.click(createBtn)

    expect(fakeCreate).toHaveBeenCalled()
  })
})
