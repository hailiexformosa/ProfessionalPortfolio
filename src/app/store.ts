import { configureStore } from '@reduxjs/toolkit'
import themeReducer from '../features/theme/themeSlice'
import projectsReducer from '../features/projects/projectsSlice'
import contactReducer from '../features/contact/contactSlice'
import type { ThemeMode } from '../features/theme/themeSlice'

function getSavedTheme(): ThemeMode {
  try {
    const savedTheme = localStorage.getItem('portfolio-theme')

    return savedTheme === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

export function createAppStore(mode: ThemeMode = 'dark') {
  return configureStore({
    reducer: {
      theme: themeReducer,
      projects: projectsReducer,
      contact: contactReducer,
    },

    preloadedState: {
      theme: {
        mode,
        layout: 'grid' as const,
      },
    },

    devTools: import.meta.env.DEV,
  })
}

export const store = createAppStore(getSavedTheme())

export type AppStore = ReturnType<typeof createAppStore>

export type RootState = ReturnType<AppStore['getState']>

export type AppDispatch = AppStore['dispatch']
