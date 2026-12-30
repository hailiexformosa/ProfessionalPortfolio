import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { afterEach, expect, test, vi } from 'vitest'
import { createAppStore } from '../../app/store'
import ContactForm from './ContactForm'

afterEach(() => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

function renderContactForm() {
  const store = createAppStore()
  const user = userEvent.setup()

  render(
    <Provider store={store}>
      <ContactForm />
    </Provider>,
  )

  return { store, user }
}

async function fillValidFields(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText(/your name/i), 'Test User')

  await user.type(screen.getByLabelText(/email address/i), 'test@example.com')

  await user.type(screen.getByLabelText(/subject/i), 'Portfolio enquiry')

  await user.type(
    screen.getByLabelText(/message/i, {
      selector: 'textarea',
    }),
    'This is a test message.',
  )
}

test('renders all required contact fields', () => {
  renderContactForm()

  expect(screen.getByLabelText(/your name/i)).toBeRequired()
  expect(screen.getByLabelText(/email address/i)).toBeRequired()
  expect(screen.getByLabelText(/subject/i)).toBeRequired()

  expect(
    screen.getByLabelText(/message/i, {
      selector: 'textarea',
    }),
  ).toBeRequired()

  expect(screen.getByRole('button', { name: /send message/i })).toBeEnabled()
})

test('displays validation errors for empty fields', async () => {
  const { user } = renderContactForm()

  await user.click(screen.getByRole('button', { name: /send message/i }))

  expect(screen.getByText('Please enter your name.')).toBeInTheDocument()

  expect(screen.getByText('Please enter your email address.')).toBeInTheDocument()

  expect(screen.getByText('Please enter a subject.')).toBeInTheDocument()

  expect(screen.getByText('Please enter your message.')).toBeInTheDocument()

  expect(screen.getByLabelText(/your name/i)).toHaveFocus()
})

test('rejects an invalid email address', async () => {
  const { user } = renderContactForm()

  await user.type(screen.getByLabelText(/email address/i), 'invalid-email')

  await user.click(screen.getByRole('button', { name: /send message/i }))

  expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument()
})

test('updates the Redux contact state when typing', async () => {
  const { user, store } = renderContactForm()

  await user.type(screen.getByLabelText(/your name/i), 'Test User')

  expect(store.getState().contact.fields.name).toBe('Test User')
})

test('submits a valid message and clears the fields', async () => {
  vi.stubEnv('VITE_CONTACT_FORM_ENDPOINT', 'https://example.com/contact')

  const mockFetch = vi.fn().mockResolvedValue({
    ok: true,
    status: 200,
  })

  vi.stubGlobal('fetch', mockFetch)

  const { user, store } = renderContactForm()

  await fillValidFields(user)

  await user.click(screen.getByRole('button', { name: /send message/i }))

  expect(await screen.findByText('Message sent successfully.')).toBeInTheDocument()

  expect(mockFetch).toHaveBeenCalledTimes(1)

  expect(store.getState().contact.status).toBe('succeeded')

  expect(screen.getByLabelText(/your name/i)).toHaveValue('')
  expect(screen.getByLabelText(/email address/i)).toHaveValue('')
  expect(screen.getByLabelText(/subject/i)).toHaveValue('')

  expect(
    screen.getByLabelText(/message/i, {
      selector: 'textarea',
    }),
  ).toHaveValue('')
})

test('displays an error and preserves fields when submission fails', async () => {
  vi.stubEnv('VITE_CONTACT_FORM_ENDPOINT', 'https://example.com/contact')

  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
    }),
  )

  const { user, store } = renderContactForm()

  await fillValidFields(user)

  await user.click(screen.getByRole('button', { name: /send message/i }))

  expect(await screen.findByRole('alert')).toHaveTextContent('Unable to send your message.')

  expect(store.getState().contact.status).toBe('failed')

  expect(screen.getByLabelText(/your name/i)).toHaveValue('Test User')

  expect(screen.getByRole('button', { name: /send message/i })).toBeEnabled()
})
