import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { expect, test } from 'vitest'
import { createAppStore } from '../app/store'
import { fetchProjects } from '../features/projects/projectsSlice'
import projectData from '../../public/data/projects.json'
import type { Project } from '../types/project'
import ProjectsPage from './ProjectsPage'

function renderProjects(loadData = true) {
  const store = createAppStore()

  if (loadData) {
    store.dispatch(fetchProjects.fulfilled(projectData as Project[], 'test-request', undefined))
  }

  const result = render(
    <Provider store={store}>
      <MemoryRouter>
        <ProjectsPage />
      </MemoryRouter>
    </Provider>,
  )

  return { store, ...result }
}

test('displays all six projects', () => {
  renderProjects()

  expect(screen.getByText('Showing 6 of 6 projects')).toBeInTheDocument()

  expect(screen.getAllByRole('article')).toHaveLength(6)
})

test('filters projects by category', async () => {
  const user = userEvent.setup()
  const { store } = renderProjects()

  const filters = screen.getByRole('group', {
    name: 'Filter projects by category',
  })

  await user.click(within(filters).getByRole('button', { name: 'React' }))

  expect(screen.getByText('Showing 2 of 6 projects')).toBeInTheDocument()

  expect(screen.getByRole('heading', { name: 'Spendly' })).toBeInTheDocument()

  expect(screen.getByRole('heading', { name: 'StudyFlow OS' })).toBeInTheDocument()

  expect(screen.getAllByRole('article')).toHaveLength(2)

  expect(store.getState().projects.categoryFilter).toBe('React')
})

test('restores all projects when All is selected', async () => {
  const user = userEvent.setup()
  renderProjects()

  const filters = screen.getByRole('group', {
    name: 'Filter projects by category',
  })

  await user.click(within(filters).getByRole('button', { name: 'React' }))

  await user.click(within(filters).getByRole('button', { name: 'All' }))

  expect(screen.getAllByRole('article')).toHaveLength(6)
})

test('switches between grid and list layouts', async () => {
  const user = userEvent.setup()
  const { store, container } = renderProjects()

  const listButton = screen.getByRole('button', {
    name: 'List view',
  })

  const gridButton = screen.getByRole('button', {
    name: 'Grid view',
  })

  await user.click(listButton)

  expect(store.getState().theme.layout).toBe('list')
  expect(listButton).toHaveAttribute('aria-pressed', 'true')

  expect(container.querySelector('.projects-gallery--list')).toBeInTheDocument()

  await user.click(gridButton)

  expect(store.getState().theme.layout).toBe('grid')
  expect(gridButton).toHaveAttribute('aria-pressed', 'true')

  expect(container.querySelector('.projects-gallery--grid')).toBeInTheDocument()
})

test('displays loading feedback while projects are unavailable', () => {
  renderProjects(false)

  expect(screen.getByText('Loading experience...')).toBeInTheDocument()
})
