import preview from '../../../.storybook/preview'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { Provider } from 'react-redux'
import { expect } from 'storybook/test'
import { createAppStore } from '../../app/store'
import { useAppSelector } from '../../app/hooks'
import { setCategoryFilter } from './projectsSlice'
import ProjectFilters from './ProjectFilters'

const categories = [
  'All',
  'Full Stack & AI',
  'Virtual Reality',
  'XR & Game Development',
  'Computer Vision',
  'React',
]

function FilterPreview({ children }: { children: ReactNode }) {
  const selectedCategory = useAppSelector((state) => state.projects.categoryFilter)

  return (
    <div
      style={{
        width: '100%',
        maxWidth: '900px',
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
        01 / Project categories
      </p>

      <h2
        style={{
          marginTop: 'var(--spacing-sm)',
          fontSize: 'var(--font-size-2xl)',
        }}
      >
        Explore by category.
      </h2>

      {children}

      <p
        style={{
          marginTop: 'var(--spacing-lg)',
          color: 'var(--color-text-secondary)',
        }}
      >
        Selected category: {selectedCategory}
      </p>
    </div>
  )
}

function FilterStoryProvider({
  initialCategory,
  children,
}: {
  initialCategory: string
  children: ReactNode
}) {
  const [store] = useState(() => {
    const newStore = createAppStore()

    newStore.dispatch(setCategoryFilter(initialCategory))

    return newStore
  })

  return (
    <Provider store={store}>
      <FilterPreview>{children}</FilterPreview>
    </Provider>
  )
}

const meta = preview.meta({
  title: 'Portfolio/ProjectFilters',

  component: ProjectFilters,

  tags: ['autodocs'],

  decorators: [
    (Story, context) => {
      const initialCategory = context.parameters.initialCategory ?? 'All'

      return (
        <FilterStoryProvider
          key={`${context.id}-${initialCategory}`}
          initialCategory={initialCategory}
        >
          <Story />
        </FilterStoryProvider>
      )
    },
  ],

  args: {
    categories,
  },

  argTypes: {
    categories: {
      control: 'object',
      description: 'Available project category filters.',
    },
  },

  parameters: {
    initialCategory: 'All',

    docs: {
      description: {
        component:
          'A reusable Redux-connected project filtering component. Category buttons provide accessible selected states, hover feedback and responsive wrapping across different screen sizes.',
      },
    },
  },
})

export const Default = meta.story({})

export const ReactSelected = meta.story({
  parameters: {
    initialCategory: 'React',
  },
})

export const VirtualRealitySelected = meta.story({
  parameters: {
    initialCategory: 'Virtual Reality',
  },
})

export const ReducedCategories = meta.story({
  args: {
    categories: ['All', 'React', 'Virtual Reality'],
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
    const button = canvas.getByRole('button', {
      name: 'React',
    })

    await userEvent.hover(button)

    await expect(button).toBeEnabled()

    await expect(button).toHaveAttribute('aria-pressed', 'false')
  },
})

export const FilterInteraction = meta.story({
  play: async ({ canvas, userEvent }) => {
    const allButton = canvas.getByRole('button', {
      name: 'All',
    })

    const reactButton = canvas.getByRole('button', {
      name: 'React',
    })

    await expect(allButton).toHaveAttribute('aria-pressed', 'true')

    await userEvent.click(reactButton)

    await expect(reactButton).toHaveAttribute('aria-pressed', 'true')

    await expect(allButton).toHaveAttribute('aria-pressed', 'false')

    await expect(canvas.getByText('Selected category: React')).toBeInTheDocument()

    await userEvent.click(allButton)

    await expect(allButton).toHaveAttribute('aria-pressed', 'true')

    await expect(reactButton).toHaveAttribute('aria-pressed', 'false')

    await expect(canvas.getByText('Selected category: All')).toBeInTheDocument()
  },
})

export const KeyboardInteraction = meta.story({
  args: {
    categories: ['All', 'React', 'Virtual Reality'],
  },

  play: async ({ canvas, userEvent }) => {
    const allButton = canvas.getByRole('button', {
      name: 'All',
    })

    const reactButton = canvas.getByRole('button', {
      name: 'React',
    })

    await userEvent.tab()

    await expect(allButton).toHaveFocus()

    await userEvent.tab()

    await expect(reactButton).toHaveFocus()

    await userEvent.keyboard('{Enter}')

    await expect(reactButton).toHaveAttribute('aria-pressed', 'true')

    await expect(canvas.getByText('Selected category: React')).toBeInTheDocument()
  },
})
