import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { Provider } from 'react-redux'
import { expect, test } from 'vitest'
import { routes } from './router'
import { createAppStore } from './store'

function renderRoute(path = '/') {
  const router = createMemoryRouter(routes, {
    initialEntries: [path],
  })

  const store = createAppStore()

  render(
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>,
  )

  return router
}

test('renders the homepage heading', () => {
  renderRoute()

  expect(
    screen.getByRole('heading', {
      name: 'Hailie Jade Formosa',
      level: 1,
    }),
  ).toBeInTheDocument()
})

test('renders the main navigation', () => {
  renderRoute()

  expect(
    screen.getByRole('navigation', {
      name: 'Main navigation',
    }),
  ).toBeInTheDocument()
})

test('navigates to the About page', async () => {
  const user = userEvent.setup()
  const router = renderRoute()

  const navigation = screen.getByRole('navigation', {
    name: 'Main navigation',
  })

  const aboutLink = within(navigation).getByRole('link', {
    name: 'About',
  })

  await user.click(aboutLink)

  expect(
    await screen.findByRole('heading', {
      name: 'Behind the code.',
      level: 1,
    }),
  ).toBeInTheDocument()

  expect(router.state.location.pathname).toBe('/about')
  expect(aboutLink).toHaveAttribute('aria-current', 'page')
})

test('navigates to the Projects page', async () => {
  const user = userEvent.setup()
  const router = renderRoute()

  const navigation = screen.getByRole('navigation', {
    name: 'Main navigation',
  })

  await user.click(
    within(navigation).getByRole('link', {
      name: 'Projects',
    }),
  )

  expect(
    await screen.findByRole('heading', {
      name: 'My projects.',
      level: 1,
    }),
  ).toBeInTheDocument()

  expect(router.state.location.pathname).toBe('/projects')
})

test('navigates to the Contact page', async () => {
  const user = userEvent.setup()
  const router = renderRoute()

  const navigation = screen.getByRole('navigation', {
    name: 'Main navigation',
  })

  await user.click(
    within(navigation).getByRole('link', {
      name: 'Contact',
    }),
  )

  expect(
    await screen.findByRole('heading', {
      name: 'Get in touch.',
      level: 1,
    }),
  ).toBeInTheDocument()

  expect(router.state.location.pathname).toBe('/contact')
})

test('renders a valid dynamic project page', async () => {
  renderRoute('/projects/fitcheck')

  expect(
    await screen.findByRole('heading', {
      name: 'FitCheck.',
      level: 1,
    }),
  ).toBeInTheDocument()

  expect(screen.getByText('ASP.NET Core MVC')).toBeInTheDocument()
})

test('renders a not found page for an invalid project', async () => {
  renderRoute('/projects/invalid-project')

  expect(
    await screen.findByRole('heading', {
      name: 'Lost in the code.',
      level: 1,
    }),
  ).toBeInTheDocument()
})

test('renders a not found page for an unknown route', async () => {
  renderRoute('/unknown-page')

  expect(
    await screen.findByRole('heading', {
      name: 'Lost in the code.',
      level: 1,
    }),
  ).toBeInTheDocument()
})
