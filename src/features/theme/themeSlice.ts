import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export type ThemeMode = 'dark' | 'light'
export type LayoutMode = 'grid' | 'list'

interface ThemeState {
  mode: ThemeMode
  layout: LayoutMode
}

const initialState: ThemeState = {
  mode: 'dark',
  layout: 'grid',
}

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme(state) {
      state.mode = state.mode === 'dark' ? 'light' : 'dark'
    },

    setTheme(state, action: PayloadAction<ThemeMode>) {
      state.mode = action.payload
    },

    setLayout(state, action: PayloadAction<LayoutMode>) {
      state.layout = action.payload
    },
  },
})

export const { toggleTheme, setTheme, setLayout } = themeSlice.actions

export default themeSlice.reducer
