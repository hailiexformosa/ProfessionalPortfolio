import preview from '../../../.storybook/preview'
import { MemoryRouter } from 'react-router-dom'
import { expect } from 'storybook/test'
import EditorialCard from './EditorialCard'

const meta = preview.meta({
  title: 'Portfolio/EditorialCard',

  component: EditorialCard,

  tags: ['autodocs'],

  decorators: [
    (Story) => (
      <MemoryRouter>
        <div
          style={{
            width: '100%',
            maxWidth: '640px',
            margin: '0 auto',
          }}
        >
          <Story />
        </div>
      </MemoryRouter>
    ),
  ],

  args: {
    number: '01',
    label: 'Portfolio',
    title: 'Explore my work.',
    href: '/projects',
    variant: 'pink',
  },

  argTypes: {
    number: {
      control: 'text',
      description: 'Editorial section number.',
    },
    label: {
      control: 'text',
      description: 'Small category label.',
    },
    title: {
      control: 'text',
      description: 'Main navigation card heading.',
    },
    href: {
      control: 'text',
      description: 'Destination route.',
    },
    variant: {
      control: 'select',
      options: ['pink', 'dark'],
      description: 'Visual colour variant.',
    },
  },

  parameters: {
    docs: {
      description: {
        component:
          'A reusable editorial navigation card featuring oversized typography, numbered section labels and an arrow icon. Available in pink and dark variants.',
      },
    },
  },
})

export const PinkVariant = meta.story({
  args: {
    number: '01',
    label: 'Portfolio',
    title: 'Explore my work.',
    href: '/projects',
    variant: 'pink',
  },
})

export const DarkVariant = meta.story({
  args: {
    number: '02',
    label: 'About me',
    title: 'Behind the code.',
    href: '/about',
    variant: 'dark',
  },
})

export const CustomContent = meta.story({
  args: {
    number: '03',
    label: 'Contact',
    title: "Let's create something.",
    href: '/contact',
    variant: 'pink',
  },
})

export const LightMode = meta.story({
  args: {
    variant: 'dark',
    number: '02',
    label: 'About me',
    title: 'Behind the code.',
    href: '/about',
  },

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
    const link = canvas.getByRole('link')

    await userEvent.hover(link)

    await expect(link).toHaveAttribute('href', '/projects')
  },
})

export const KeyboardFocus = meta.story({
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole('link')

    await userEvent.tab()

    await expect(link).toHaveFocus()

    await expect(link).toHaveAttribute('href', '/projects')
  },
})
