import { describe, expect, test } from 'vitest'
import contactReducer, { updateField, resetForm, submitContactForm } from './contactSlice'
import type { ContactFields } from './contactSlice'

const sampleFields: ContactFields = {
  name: 'Test User',
  email: 'test@example.com',
  subject: 'Portfolio enquiry',
  message: 'I would like to discuss a project.',
}

describe('contactSlice', () => {
  test('initialises with empty form fields', () => {
    const state = contactReducer(undefined, {
      type: 'unknown',
    })

    expect(state.fields.name).toBe('')
    expect(state.fields.email).toBe('')
    expect(state.fields.subject).toBe('')
    expect(state.fields.message).toBe('')
    expect(state.status).toBe('idle')
  })

  test('updates an individual form field', () => {
    const state = contactReducer(
      undefined,
      updateField({
        field: 'name',
        value: 'Test User',
      }),
    )

    expect(state.fields.name).toBe('Test User')
  })

  test('resets the contact form', () => {
    const initialState = contactReducer(
      undefined,
      updateField({
        field: 'name',
        value: 'Test User',
      }),
    )

    const state = contactReducer(initialState, resetForm())

    expect(state.fields.name).toBe('')
    expect(state.status).toBe('idle')
  })

  test('handles the submission loading state', () => {
    const state = contactReducer(undefined, submitContactForm.pending('request-1', sampleFields))

    expect(state.status).toBe('loading')
  })

  test('clears fields after successful submission', () => {
    const initialState = contactReducer(
      undefined,
      updateField({
        field: 'name',
        value: 'Test User',
      }),
    )

    const state = contactReducer(
      initialState,
      submitContactForm.fulfilled(undefined, 'request-1', sampleFields),
    )

    expect(state.status).toBe('succeeded')
    expect(state.fields.name).toBe('')
  })

  test('stores a submission error', () => {
    const state = contactReducer(
      undefined,
      submitContactForm.rejected(new Error('Invalid email address.'), 'request-1', sampleFields),
    )

    expect(state.status).toBe('failed')
    expect(state.error).toBe('Invalid email address.')
  })
})
