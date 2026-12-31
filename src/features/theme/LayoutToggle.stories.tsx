import preview from '../../../.storybook/preview'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { Provider } from 'react-redux'
import { expect } from 'storybook/test'
import { createAppStore } from '../../app/store'
import { useAppSelector } from '../../app/hooks'
import { setLayout } from './themeSlice'
import type { LayoutMode } from './themeSlice'
import LayoutToggle from './LayoutToggle'

function LayoutPreview({ children }: { children: ReactNode }) {
  const layout = useAppSelector((state) => state.theme.layout)

  const projects = ['Spendly', 'StudyFlow OS', 'FitCheck', 'BaristaVR']

  return (
    <div
      style={{
        width: '100%',
        maxWidth: '800px',
        margin: '0 auto',
      }}
    >
      <p
        style={{
          color: 'var(--color-accent)',
          fontSize: 'var(--font-size-xs)',
          letterSpacing: 'var(--letter-spacing-wide)',
          textTransform: 'uppercase',
        }}
      >
        01 / Gallery appearance
      </p>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 'var(--spacing-md)',
          flexWrap: 'wrap',
          marginTop: 'var(--spacing-sm)',
          marginBottom: 'var(--spacing-lg)',
        }}
      >
        <h2
          style={{
            fontSize: 'var(--font-size-2xl)',
          }}
        >
          Choose your layout.
        </h2>

        {children}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: layout === 'grid' ? 'repeat(2, minmax(0, 1fr))' : 'minmax(0, 1fr)',
          gap: 'var(--spacing-md)',
        }}
      >
        {projects.map((project, index) => (
          <div
            key={project}
            style={{
              backgroundColor: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              padding: 'var(--spacing-lg)',
              minHeight: layout === 'grid' ? '120px' : '65px',
              display: 'flex',
              flexDirection: layout === 'grid' ? 'column' : 'row',
              alignItems: layout === 'grid' ? 'flex-start' : 'center',
              justifyContent: 'space-between',
              gap: 'var(--spacing-sm)',
              overflowWrap: 'anywhere',
            }}
          >
            <span
              style={{
                color: 'var(--color-accent)',
                fontSize: 'var(--font-size-xs)',
              }}
            >
              {String(index + 1).padStart(2, '0')}
            </span>

            <strong>{project}</strong>
          </div>
        ))}
      </div>

      <p
        style={{
          marginTop: 'var(--spacing-lg)',
          color: 'var(--color-text-secondary)',
        }}
      >
        Current layout: {layout}
      </p>
    </div>
  )
}

function LayoutStoryProvider({
  initialLayout,
  children,
}: {
  initialLayout: LayoutMode
  children: ReactNode
}) {
  const [store] = useState(() => {
    const newStore = createAppStore()

    newStore.dispatch(setLayout(initialLayout))

    return newStore
  })

  return (
    <Provider store={store}>
      <LayoutPreview>{children}</LayoutPreview>
    </Provider>
  )
}

const meta = preview.meta({
  title: 'Portfolio/LayoutToggle',

  component: LayoutToggle,

  tags: ['autodocs'],

  decorators: [
    (Story, context) => {
      const initialLayout: LayoutMode =
        context.parameters.initialLayout === 'list' ? 'list' : 'grid'

      return (
        <LayoutStoryProvider key={`${context.id}-${initialLayout}`} initialLayout={initialLayout}>
          <Story />
        </LayoutStoryProvider>
      )
    },
  ],

  parameters: {
    initialLayout: 'grid',

    docs: {
      description: {
        component:
          'A reusable Redux-connected layout selector that allows users to switch between grid and list views. The component provides accessible button labels, selected states, hover feedback and keyboard interaction.',
      },
    },
  },
})

export const GridView = meta.story({})

export const ListView = meta.story({
  parameters: {
    initialLayout: 'list',
  },
})

export const LightMode = meta.story({
  globals: {
    theme: 'light',
  },
})

export const Mobile = meta.story({
  globals: {
    viewport: {
      value: 'mobile',
      isRotated: false,
    },
  },
})

export const HoverInteraction = meta.story({
  play: async ({ canvas, userEvent }) => {
    const listButton = canvas.getByRole('button', {
      name: 'List view',
    })

    await userEvent.hover(listButton)

    await expect(listButton).toBeEnabled()

    await expect(listButton).toHaveAttribute('aria-pressed', 'false')
  },
})

export const LayoutInteraction = meta.story({
  play: async ({ canvas, userEvent }) => {
    const gridButton = canvas.getByRole('button', {
      name: 'Grid view',
    })

    const listButton = canvas.getByRole('button', {
      name: 'List view',
    })

    await expect(gridButton).toHaveAttribute('aria-pressed', 'true')

    await expect(listButton).toHaveAttribute('aria-pressed', 'false')

    await userEvent.click(listButton)

    await expect(listButton).toHaveAttribute('aria-pressed', 'true')

    await expect(gridButton).toHaveAttribute('aria-pressed', 'false')

    await expect(canvas.getByText('Current layout: list')).toBeInTheDocument()

    await userEvent.click(gridButton)

    await expect(gridButton).toHaveAttribute('aria-pressed', 'true')

    await expect(listButton).toHaveAttribute('aria-pressed', 'false')

    await expect(canvas.getByText('Current layout: grid')).toBeInTheDocument()
  },
})

export const KeyboardInteraction = meta.story({
  play: async ({ canvas, userEvent }) => {
    const gridButton = canvas.getByRole('button', {
      name: 'Grid view',
    })

    const listButton = canvas.getByRole('button', {
      name: 'List view',
    })

    await userEvent.tab()

    await expect(gridButton).toHaveFocus()

    await userEvent.tab()

    await expect(listButton).toHaveFocus()

    await userEvent.keyboard('{Enter}')

    await expect(listButton).toHaveAttribute('aria-pressed', 'true')

    await expect(canvas.getByText('Current layout: list')).toBeInTheDocument()
  },
})
