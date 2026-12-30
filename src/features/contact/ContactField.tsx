interface ContactFieldProps {
  name: string
  label: string
  value: string
  placeholder: string
  type?: 'text' | 'email'
  multiline?: boolean
  disabled?: boolean
  error?: string
  maxLength: number
  onChange: (value: string) => void
}

function ContactField({
  name,
  label,
  value,
  placeholder,
  type = 'text',
  multiline = false,
  disabled = false,
  error,
  maxLength,
  onChange,
}: ContactFieldProps) {
  const id = `contact-${name}`

  return (
    <div className="contact-field">
      <label htmlFor={id}>
        {label} <span aria-hidden="true">*</span>
      </label>

      {multiline ? (
        <textarea
          id={id}
          name={name}
          value={value}
          placeholder={placeholder}
          rows={6}
          required
          maxLength={maxLength}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          placeholder={placeholder}
          required
          maxLength={maxLength}
          disabled={disabled}
          autoComplete={name === 'name' ? 'name' : name === 'email' ? 'email' : undefined}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          onChange={(event) => onChange(event.target.value)}
        />
      )}

      {error && (
        <span id={`${id}-error`} className="contact-field-error">
          {error}
        </span>
      )}
    </div>
  )
}

export default ContactField
