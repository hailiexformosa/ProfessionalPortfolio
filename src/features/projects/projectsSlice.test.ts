import { describe, expect, test } from 'vitest'
import projectsReducer, {
  fetchProjects,
  setCategoryFilter,
  setSelectedProject,
  resetFilters,
} from './projectsSlice'
import type { Project } from '../../types/project'

const sampleProjects: Project[] = [
  {
    id: 'fitcheck',
    title: 'FitCheck',
    category: 'Full Stack & AI',
    description: 'AI-powered fashion assistant.',
    technologies: ['C#', 'ASP.NET Core MVC'],
    image: null,
    status: 'in-development',
    featured: true,
  },
]

describe('projectsSlice', () => {
  test('initialises with an empty project list', () => {
    const state = projectsReducer(undefined, {
      type: 'unknown',
    })

    expect(state.items).toEqual([])
    expect(state.categoryFilter).toBe('All')
    expect(state.status).toBe('idle')
  })

  test('updates the category filter', () => {
    const state = projectsReducer(undefined, setCategoryFilter('React'))

    expect(state.categoryFilter).toBe('React')
  })

  test('selects a project', () => {
    const state = projectsReducer(undefined, setSelectedProject('fitcheck'))

    expect(state.selectedProjectId).toBe('fitcheck')
  })

  test('resets the category filter', () => {
    const initialState = projectsReducer(undefined, setCategoryFilter('React'))

    const state = projectsReducer(initialState, resetFilters())

    expect(state.categoryFilter).toBe('All')
  })

  test('handles the loading state', () => {
    const state = projectsReducer(undefined, fetchProjects.pending('request-1', undefined))

    expect(state.status).toBe('loading')
    expect(state.error).toBeNull()
  })

  test('stores successfully fetched projects', () => {
    const state = projectsReducer(
      undefined,
      fetchProjects.fulfilled(sampleProjects, 'request-1', undefined),
    )

    expect(state.status).toBe('succeeded')
    expect(state.items).toEqual(sampleProjects)
  })

  test('handles a failed project request', () => {
    const state = projectsReducer(
      undefined,
      fetchProjects.rejected(new Error('Unable to load projects.'), 'request-1', undefined),
    )

    expect(state.status).toBe('failed')
    expect(state.error).toBe('Unable to load projects.')
  })
})
