import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { expect, test } from 'vitest'
import { createAppStore } from '../../app/store'
import ThemeToggle from './ThemeToggle'

test('switches from dark mode to light mode', async () => {
  const user = userEvent.setup()
  const store = createAppStore()

  render(
    <Provider store={store}>
      <ThemeToggle />
    </Provider>,
  )

  await user.click(
    screen.getByRole('button', {
      name: 'Switch to light mode',
    }),
  )

  expect(store.getState().theme.mode).toBe('light')

  expect(
    screen.getByRole('button', {
      name: 'Switch to dark mode',
    }),
  ).toBeInTheDocument()
})

test('switches from light mode to dark mode', async () => {
  const user = userEvent.setup()
  const store = createAppStore('light')

  render(
    <Provider store={store}>
      <ThemeToggle />
    </Provider>,
  )

  await user.click(
    screen.getByRole('button', {
      name: 'Switch to dark mode',
    }),
  )

  expect(store.getState().theme.mode).toBe('dark')

  expect(
    screen.getByRole('button', {
      name: 'Switch to light mode',
    }),
  ).toBeInTheDocument()
})
