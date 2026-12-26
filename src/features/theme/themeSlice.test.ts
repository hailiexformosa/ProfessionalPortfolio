import { describe, expect, test } from 'vitest'
import themeReducer, { toggleTheme, setTheme, setLayout } from './themeSlice'

describe('themeSlice', () => {
  test('initialises with dark mode and grid layout', () => {
    const state = themeReducer(undefined, {
      type: 'unknown',
    })

    expect(state.mode).toBe('dark')
    expect(state.layout).toBe('grid')
  })

  test('toggles from dark mode to light mode', () => {
    const state = themeReducer(undefined, toggleTheme())

    expect(state.mode).toBe('light')
  })

  test('toggles from light mode to dark mode', () => {
    const initialState = themeReducer(undefined, setTheme('light'))

    const state = themeReducer(initialState, toggleTheme())

    expect(state.mode).toBe('dark')
  })

  test('sets a specific theme', () => {
    const state = themeReducer(undefined, setTheme('light'))

    expect(state.mode).toBe('light')
  })

  test('changes the gallery layout to list', () => {
    const state = themeReducer(undefined, setLayout('list'))

    expect(state.layout).toBe('list')
  })
})
