import { useState, type ComponentProps } from 'react'
import preview from '../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import ContactField from './ContactField'
import './ContactForm.css'

function InteractiveContactField(args: ComponentProps<typeof ContactField>) {
  const [value, setValue] = useState(args.value)

  return (
    <ContactField
      {...args}
      value={value}
      onChange={(newValue) => {
        setValue(newValue)
        args.onChange(newValue)
      }}
    />
  )
}

const meta = preview.meta({
  title: 'Portfolio/ContactField',

  component: ContactField,

  tags: ['autodocs'],

  decorators: [
    (Story) => (
      <div
        style={{
          width: '100%',
          maxWidth: '560px',
          margin: '0 auto',
        }}
      >
        <Story />
      </div>
    ),
  ],

  args: {
    name: 'name',
    label: 'Your name',
    value: '',
    placeholder: 'Enter your name',
    type: 'text',
    multiline: false,
    disabled: false,
    maxLength: 100,
    onChange: fn(),
  },

  argTypes: {
    name: {
      control: 'text',
      description: 'Unique field identifier.',
    },

    label: {
      control: 'text',
      description: 'Accessible field label.',
    },

    value: {
      control: 'text',
      description: 'Initial controlled input value.',
    },

    placeholder: {
      control: 'text',
      description: 'Placeholder displayed when empty.',
    },

    type: {
      control: 'select',
      options: ['text', 'email'],
    },

    multiline: {
      control: 'boolean',
      description: 'Displays a textarea instead of an input.',
    },

    disabled: {
      control: 'boolean',
      description: 'Prevents user interaction.',
    },

    error: {
      control: 'text',
      description: 'Accessible validation error message.',
    },

    maxLength: {
      control: 'number',
      description: 'Maximum permitted character count.',
    },

    onChange: {
      control: false,
      description: 'Callback triggered when the value changes.',
    },
  },

  render: (args) => <InteractiveContactField key={`${args.name}-${args.value}`} {...args} />,

  parameters: {
    docs: {
      description: {
        component:
          'A reusable controlled contact form field supporting text inputs, email inputs, multiline messages, validation feedback and disabled states. Accessible labels and error descriptions provide keyboard and assistive technology support.',
      },
    },
  },
})

export const Default = meta.story({})

export const EmailInput = meta.story({
  args: {
    name: 'email',
    label: 'Email address',
    placeholder: 'Enter your email address',
    type: 'email',
    maxLength: 254,
  },
})

export const FilledInput = meta.story({
  args: {
    value: 'Example User',
  },
})

export const ValidationError = meta.story({
  args: {
    name: 'email',
    label: 'Email address',
    placeholder: 'Enter your email address',
    type: 'email',
    value: 'invalid-email',
    error: 'Please enter a valid email address.',
    maxLength: 254,
  },

  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', {
      name: 'Email address',
    })

    await expect(input).toHaveAttribute('aria-invalid', 'true')

    await expect(input).toHaveAccessibleDescription('Please enter a valid email address.')

    await expect(canvas.getByText('Please enter a valid email address.')).toBeInTheDocument()
  },
})

export const Disabled = meta.story({
  args: {
    value: 'Example User',
    disabled: true,
  },

  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', {
      name: 'Your name',
    })

    await expect(input).toBeDisabled()
  },
})

export const Multiline = meta.story({
  args: {
    name: 'message',
    label: 'Message',
    placeholder: 'Tell me about your project...',
    multiline: true,
    maxLength: 2000,
  },
})

export const LightMode = meta.story({
  globals: {
    theme: 'light',
  },
})

export const Mobile = meta.story({
  args: {
    name: 'message',
    label: 'Message',
    placeholder: 'Tell me about your project...',
    multiline: true,
    maxLength: 2000,
  },

  globals: {
    viewport: {
      value: 'mobile',
      isRotated: false,
    },
  },
})

export const HoverInteraction = meta.story({
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', {
      name: 'Your name',
    })

    await userEvent.hover(input)

    await expect(input).toBeEnabled()
  },
})

export const TypingInteraction = meta.story({
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', {
      name: 'Your name',
    })

    await userEvent.clear(input)

    await userEvent.type(input, 'Example User')

    await expect(input).toHaveValue('Example User')
  },
})

export const KeyboardFocus = meta.story({
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', {
      name: 'Your name',
    })

    await userEvent.tab()

    await expect(input).toHaveFocus()
  },
})
