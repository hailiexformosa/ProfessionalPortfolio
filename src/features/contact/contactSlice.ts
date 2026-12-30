import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface ContactFields {
  name: string
  email: string
  subject: string
  message: string
}

interface ContactState {
  fields: ContactFields
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

const initialFields: ContactFields = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

const initialState: ContactState = {
  fields: { ...initialFields },
  status: 'idle',
  error: null,
}

export const submitContactForm = createAsyncThunk<void, ContactFields>(
  'contact/submitContactForm',
  async (fields) => {
    const cleanedFields: ContactFields = {
      name: fields.name.trim(),
      email: fields.email.trim(),
      subject: fields.subject.trim(),
      message: fields.message.trim(),
    }

    if (
      !cleanedFields.name ||
      !cleanedFields.email ||
      !cleanedFields.subject ||
      !cleanedFields.message
    ) {
      throw new Error('Please complete all required fields.')
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(cleanedFields.email)) {
      throw new Error('Please enter a valid email address.')
    }

    if (
      cleanedFields.name.length > 100 ||
      cleanedFields.email.length > 254 ||
      cleanedFields.subject.length > 150 ||
      cleanedFields.message.length > 2000
    ) {
      throw new Error('One or more fields exceed the maximum length.')
    }

    const endpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT

    if (!endpoint) {
      throw new Error('The contact service is currently unavailable.')
    }

    let response: Response

    try {
      response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(cleanedFields),
      })
    } catch {
      throw new Error('Unable to connect to the contact service. Please try again.')
    }

    if (response.status === 429) {
      throw new Error('Too many requests. Please wait before trying again.')
    }

    if (!response.ok) {
      throw new Error('Your message could not be sent. Please try again.')
    }
  },
)

const contactSlice = createSlice({
  name: 'contact',
  initialState,
  reducers: {
    updateField(
      state,
      action: PayloadAction<{
        field: keyof ContactFields
        value: string
      }>,
    ) {
      if (state.status === 'loading') {
        return
      }

      state.fields[action.payload.field] = action.payload.value
      state.status = 'idle'
      state.error = null
    },

    resetForm(state) {
      state.fields = { ...initialFields }
      state.status = 'idle'
      state.error = null
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(submitContactForm.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(submitContactForm.fulfilled, (state) => {
        state.status = 'succeeded'
        state.fields = { ...initialFields }
        state.error = null
      })
      .addCase(submitContactForm.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message ?? 'An unexpected error occurred.'
      })
  },
})

export const { updateField, resetForm } = contactSlice.actions

export default contactSlice.reducer
