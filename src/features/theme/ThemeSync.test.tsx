import { act, render } from '@testing-library/react'
import { Provider } from 'react-redux'
import { afterEach, expect, test } from 'vitest'
import { createAppStore } from '../../app/store'
import { toggleTheme } from './themeSlice'
import ThemeSync from './ThemeSync'

afterEach(() => {
  localStorage.removeItem('portfolio-theme')
  delete document.documentElement.dataset.theme
})

test('applies the initial theme to the document', () => {
  const store = createAppStore()

  render(
    <Provider store={store}>
      <ThemeSync />
    </Provider>,
  )

  expect(document.documentElement.dataset.theme).toBe('dark')
  expect(localStorage.getItem('portfolio-theme')).toBe('dark')
})

test('updates and saves the selected theme', () => {
  const store = createAppStore()

  render(
    <Provider store={store}>
      <ThemeSync />
    </Provider>,
  )

  act(() => {
    store.dispatch(toggleTheme())
  })

  expect(document.documentElement.dataset.theme).toBe('light')
  expect(localStorage.getItem('portfolio-theme')).toBe('light')
})
