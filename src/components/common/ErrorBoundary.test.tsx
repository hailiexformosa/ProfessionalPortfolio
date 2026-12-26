import { render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import ErrorBoundary from './ErrorBoundary'

function BrokenComponent(): never {
  throw new Error('Intentional test error')
}

test('renders children when no error occurs', () => {
  render(
    <ErrorBoundary>
      <p>Application loaded successfully</p>
    </ErrorBoundary>,
  )

  expect(screen.getByText('Application loaded successfully')).toBeInTheDocument()
})

test('displays recovery options when a component crashes', () => {
  const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

  try {
    render(
      <ErrorBoundary>
        <BrokenComponent />
      </ErrorBoundary>,
    )

    expect(screen.getByRole('alert')).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: 'Something went wrong.',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('button', {
        name: 'Reload page',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('link', {
        name: 'Back to homepage',
      }),
    ).toHaveAttribute('href', '/')
  } finally {
    consoleSpy.mockRestore()
  }
})
