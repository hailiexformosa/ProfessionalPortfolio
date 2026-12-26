import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import App from './App'

test('renders the portfolio heading', () => {
  render(<App />)

  expect(
    screen.getByRole('heading', {
      name: 'Hailie Jade Formosa',
      level: 1,
    }),
  ).toBeInTheDocument()
})

test('renders the main navigation', () => {
  render(<App />)

  expect(
    screen.getByRole('navigation', {
      name: 'Main navigation',
    }),
  ).toBeInTheDocument()
})
