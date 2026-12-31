import preview from '../../../.storybook/preview'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { Provider } from 'react-redux'
import { expect } from 'storybook/test'
import { createAppStore } from '../../app/store'
import { useAppSelector } from '../../app/hooks'
import type { ThemeMode } from '../../features/theme/themeSlice'
import ThemeToggle from './ThemeToggle'

function ThemePreview({ children }: { children: ReactNode }) {
  const mode = useAppSelector((state) => state.theme.mode)

  return (
    <div
      data-theme={mode}
      style={{
        backgroundColor: 'var(--color-background)',
        color: 'var(--color-text)',
        border: '1px solid var(--color-border)',
        padding: 'var(--spacing-xl)',
        maxWidth: '480px',
        margin: '0 auto',
        colorScheme: mode,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 'var(--spacing-lg)',
        }}
      >
        <div>
          <p
            style={{
              color: 'var(--color-accent)',
              fontSize: 'var(--font-size-xs)',
              letterSpacing: 'var(--letter-spacing-wide)',
              textTransform: 'uppercase',
            }}
          >
            01 / Appearance
          </p>

          <h2
            style={{
              marginTop: 'var(--spacing-sm)',
              fontSize: 'var(--font-size-xl)',
            }}
          >
            Portfolio theme.
          </h2>
        </div>

        {children}
      </div>

      <p
        style={{
          marginTop: 'var(--spacing-lg)',
          color: 'var(--color-text-secondary)',
        }}
      >
        Current theme: {mode}
      </p>
    </div>
  )
}

function ThemeStoryProvider({ mode, children }: { mode: ThemeMode; children: ReactNode }) {
  const [store] = useState(() => createAppStore(mode))

  return (
    <Provider store={store}>
      <ThemePreview>{children}</ThemePreview>
    </Provider>
  )
}

const meta = preview.meta({
  title: 'Portfolio/ThemeToggle',

  component: ThemeToggle,

  tags: ['autodocs'],

  decorators: [
    (Story, context) => {
      const mode = context.globals.theme === 'light' ? 'light' : 'dark'

      return (
        <ThemeStoryProvider key={`${context.id}-${mode}`} mode={mode}>
          <Story />
        </ThemeStoryProvider>
      )
    },
  ],

  parameters: {
    docs: {
      description: {
        component:
          'An accessible Redux-connected theme toggle that switches the portfolio between dark and light colour schemes. The component includes dynamic accessible labels, hover styling and keyboard support.',
      },
    },
  },
})

export const DarkMode = meta.story({
  globals: {
    theme: 'dark',
  },
})

export const LightMode = meta.story({
  globals: {
    theme: 'light',
  },
})

export const ToggleInteraction = meta.story({
  globals: {
    theme: 'dark',
  },

  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', {
      name: 'Switch to light mode',
    })

    await expect(canvas.getByText('Current theme: dark')).toBeInTheDocument()

    await userEvent.click(button)

    await expect(button).toHaveAccessibleName('Switch to dark mode')

    await expect(canvas.getByText('Current theme: light')).toBeInTheDocument()

    await userEvent.click(button)

    await expect(button).toHaveAccessibleName('Switch to light mode')

    await expect(canvas.getByText('Current theme: dark')).toBeInTheDocument()
  },
})

export const HoverInteraction = meta.story({
  globals: {
    theme: 'dark',
  },

  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', {
      name: 'Switch to light mode',
    })

    await userEvent.hover(button)

    await expect(button).toBeEnabled()
  },
})

export const KeyboardInteraction = meta.story({
  globals: {
    theme: 'dark',
  },

  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', {
      name: 'Switch to light mode',
    })

    await userEvent.tab()

    await expect(button).toHaveFocus()

    await userEvent.keyboard('{Enter}')

    await expect(button).toHaveAccessibleName('Switch to dark mode')

    await expect(canvas.getByText('Current theme: light')).toBeInTheDocument()
  },
})

export const Mobile = meta.story({
  globals: {
    theme: 'dark',

    viewport: {
      value: 'mobile',
      isRotated: false,
    },
  },
})
