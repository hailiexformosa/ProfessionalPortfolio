import { afterEach, expect, test, vi } from 'vitest'
import { createAppStore } from '../../app/store'
import { submitContactForm } from './contactSlice'

const validFields = {
  name: 'Test User',
  email: 'test@example.com',
  subject: 'Portfolio enquiry',
  message: 'This is a test message.',
}

afterEach(() => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

test('sets loading status while submitting a message', async () => {
  vi.stubEnv('VITE_CONTACT_FORM_ENDPOINT', 'https://example.com/contact')

  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
    }),
  )

  const store = createAppStore()

  const request = store.dispatch(submitContactForm(validFields))

  expect(store.getState().contact.status).toBe('loading')

  await request

  expect(store.getState().contact.status).toBe('succeeded')
})

test('sends the correct JSON payload', async () => {
  const endpoint = 'https://example.com/contact'

  vi.stubEnv('VITE_CONTACT_FORM_ENDPOINT', endpoint)

  const mockFetch = vi.fn().mockResolvedValue({
    ok: true,
    status: 200,
  })

  vi.stubGlobal('fetch', mockFetch)

  const store = createAppStore()

  await store.dispatch(submitContactForm(validFields))

  expect(mockFetch).toHaveBeenCalledWith(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(validFields),
  })
})

test('handles network connection errors', async () => {
  vi.stubEnv('VITE_CONTACT_FORM_ENDPOINT', 'https://example.com/contact')

  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Network error')))

  const store = createAppStore()

  await store.dispatch(submitContactForm(validFields))

  expect(store.getState().contact.status).toBe('failed')

  expect(store.getState().contact.error).toBe(
    'Unable to connect to the contact service. Please try again.',
  )
})

test('handles rate limiting', async () => {
  vi.stubEnv('VITE_CONTACT_FORM_ENDPOINT', 'https://example.com/contact')

  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: false,
      status: 429,
    }),
  )

  const store = createAppStore()

  await store.dispatch(submitContactForm(validFields))

  expect(store.getState().contact.status).toBe('failed')

  expect(store.getState().contact.error).toBe('Too many requests. Please wait before trying again.')
})

test('handles missing endpoint configuration', async () => {
  vi.stubEnv('VITE_CONTACT_FORM_ENDPOINT', '')

  const mockFetch = vi.fn()

  vi.stubGlobal('fetch', mockFetch)

  const store = createAppStore()

  await store.dispatch(submitContactForm(validFields))

  expect(store.getState().contact.status).toBe('failed')

  expect(store.getState().contact.error).toBe('The contact service is currently unavailable.')

  expect(mockFetch).not.toHaveBeenCalled()
})

test('rejects invalid data before making a request', async () => {
  vi.stubEnv('VITE_CONTACT_FORM_ENDPOINT', 'https://example.com/contact')

  const mockFetch = vi.fn()

  vi.stubGlobal('fetch', mockFetch)

  const store = createAppStore()

  await store.dispatch(
    submitContactForm({
      ...validFields,
      email: 'invalid-email',
    }),
  )

  expect(store.getState().contact.status).toBe('failed')

  expect(store.getState().contact.error).toBe('Please enter a valid email address.')

  expect(mockFetch).not.toHaveBeenCalled()
})
