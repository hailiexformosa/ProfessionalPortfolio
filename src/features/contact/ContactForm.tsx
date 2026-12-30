import { useState } from 'react'
import type { FormEvent } from 'react'
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { updateField, submitContactForm } from './contactSlice'
import type { ContactFields } from './contactSlice'
import ContactField from './ContactField'
import './ContactForm.css'

type FieldErrors = Partial<Record<keyof ContactFields, string>>

function validateFields(fields: ContactFields): FieldErrors {
  const errors: FieldErrors = {}

  if (!fields.name.trim()) {
    errors.name = 'Please enter your name.'
  }

  if (!fields.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!fields.subject.trim()) {
    errors.subject = 'Please enter a subject.'
  }

  if (!fields.message.trim()) {
    errors.message = 'Please enter your message.'
  }

  return errors
}

function ContactForm() {
  const dispatch = useAppDispatch()

  const fields = useAppSelector((state) => state.contact.fields)
  const status = useAppSelector((state) => state.contact.status)
  const error = useAppSelector((state) => state.contact.error)

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})

  const isSubmitting = status === 'loading'

  function handleChange(field: keyof ContactFields, value: string) {
    dispatch(updateField({ field, value }))

    setFieldErrors((previous) => ({
      ...previous,
      [field]: undefined,
    }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (isSubmitting) {
      return
    }

    const errors = validateFields(fields)

    setFieldErrors(errors)

    if (Object.keys(errors).length > 0) {
      const firstInvalidField = Object.keys(errors)[0]

      document.getElementById(`contact-${firstInvalidField}`)?.focus()

      return
    }

    void dispatch(submitContactForm(fields))
  }

  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit}
      aria-label="Contact form"
      aria-busy={isSubmitting}
      noValidate
    >
      <div className="contact-form-heading">
        <span>02 / Send a message</span>
        <p>All fields are required.</p>
      </div>

      <ContactField
        name="name"
        label="Your name"
        value={fields.name}
        placeholder="Full name"
        maxLength={100}
        disabled={isSubmitting}
        error={fieldErrors.name}
        onChange={(value) => handleChange('name', value)}
      />

      <ContactField
        name="email"
        label="Email address"
        type="email"
        value={fields.email}
        placeholder="you@example.com"
        maxLength={254}
        disabled={isSubmitting}
        error={fieldErrors.email}
        onChange={(value) => handleChange('email', value)}
      />

      <ContactField
        name="subject"
        label="Subject"
        value={fields.subject}
        placeholder="What is it about?"
        maxLength={150}
        disabled={isSubmitting}
        error={fieldErrors.subject}
        onChange={(value) => handleChange('subject', value)}
      />

      <ContactField
        name="message"
        label="Message"
        value={fields.message}
        placeholder="Tell me about your idea..."
        multiline
        maxLength={2000}
        disabled={isSubmitting}
        error={fieldErrors.message}
        onChange={(value) => handleChange('message', value)}
      />

      <span className="contact-character-count">{fields.message.length} / 2000</span>

      <p className="contact-privacy-notice">
        Your details will be processed through Formspree and used to respond to your enquiry.
      </p>

      <button type="submit" className="contact-submit" disabled={isSubmitting}>
        {isSubmitting ? 'Sending message...' : 'Send message'}

        {isSubmitting ? (
          <span className="contact-submit-spinner" aria-hidden="true" />
        ) : (
          <ArrowOutwardIcon aria-hidden="true" />
        )}
      </button>

      {status === 'succeeded' && (
        <div className="contact-feedback contact-feedback--success" role="status">
          <strong>Message sent successfully.</strong>
          <p>Thank you for getting in touch. I'll get back to you as soon as possible.</p>
        </div>
      )}

      {status === 'failed' && (
        <div className="contact-feedback contact-feedback--error" role="alert">
          <strong>Unable to send your message.</strong>
          <p>{error}</p>
        </div>
      )}
    </form>
  )
}

export default ContactForm
