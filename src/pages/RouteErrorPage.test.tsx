import { render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { expect, test, vi } from 'vitest'
import RouteErrorPage from './RouteErrorPage'

function BrokenPage(): never {
  throw new Error('Intentional route error')
}

test('displays the route error fallback when a page crashes', async () => {
  const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

  try {
    const router = createMemoryRouter([
      {
        path: '/',
        element: <BrokenPage />,
        errorElement: <RouteErrorPage />,
      },
    ])

    render(<RouterProvider router={router} />)

    expect(
      await screen.findByRole('heading', {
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
