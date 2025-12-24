import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'

test('renders heading', () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  )
  expect(screen.getAllByText(/MiniCRM/i).length).toBeGreaterThan(0)
  expect(screen.getAllByText(/Demo/i).length).toBeGreaterThan(0)
})
