import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface ContactFields {
  name: string
  email: string
  subject: string
  message: string
}

type SubmissionStatus = 'idle' | 'loading' | 'succeeded' | 'failed'

interface ContactState {
  fields: ContactFields
  status: SubmissionStatus
  error: string | null
}

const initialState: ContactState = {
  fields: {
    name: '',
    email: '',
    subject: '',
    message: '',
  },
  status: 'idle',
  error: null,
}

export const submitContactForm = createAsyncThunk<void, ContactFields>(
  'contact/submitContactForm',
  async (fields) => {
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 1000)
    })

    if (
      !fields.name.trim() ||
      !fields.email.trim() ||
      !fields.subject.trim() ||
      !fields.message.trim()
    ) {
      throw new Error('Please complete all required fields.')
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(fields.email.trim())) {
      throw new Error('Please enter a valid email address.')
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
      const { field, value } = action.payload

      state.fields[field] = value

      if (state.status !== 'loading') {
        state.status = 'idle'
        state.error = null
      }
    },

    resetForm(state) {
      state.fields = { ...initialState.fields }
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
        state.fields = { ...initialState.fields }
      })

      .addCase(submitContactForm.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message ?? 'Unable to submit the form.'
      })
  },
})

export const { updateField, resetForm } = contactSlice.actions

export default contactSlice.reducer
