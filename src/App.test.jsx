import { render, screen } from '@testing-library/react'
import App from './App'
import '@testing-library/jest-dom'

test('renders Mini Seller Console title', async () => {
  render(<App />)
  expect(await screen.findByText(/Mini Seller Console/i)).toBeInTheDocument()
})
