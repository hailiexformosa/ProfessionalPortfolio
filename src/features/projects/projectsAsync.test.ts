import { afterEach, expect, test, vi } from 'vitest'
import { createAppStore } from '../../app/store'
import { fetchProjects } from './projectsSlice'
import projectData from '../../../public/data/projects.json'

afterEach(() => {
  vi.unstubAllGlobals()
})

test('fetches projects successfully', async () => {
  const mockFetch = vi.fn().mockResolvedValue({
    ok: true,
    json: async () => projectData,
  })

  vi.stubGlobal('fetch', mockFetch)

  const store = createAppStore()

  await store.dispatch(fetchProjects())

  expect(store.getState().projects.status).toBe('succeeded')
  expect(store.getState().projects.items).toHaveLength(6)
  expect(store.getState().projects.error).toBeNull()
})

test('handles a failed project request', async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: false,
      status: 404,
    }),
  )

  const store = createAppStore()

  await store.dispatch(fetchProjects())

  expect(store.getState().projects.status).toBe('failed')
  expect(store.getState().projects.error).toBe('Unable to load projects.')
})

test('retries successfully after a failed request', async () => {
  const mockFetch = vi
    .fn()
    .mockResolvedValueOnce({
      ok: false,
      status: 404,
    })
    .mockResolvedValueOnce({
      ok: true,
      json: async () => projectData,
    })

  vi.stubGlobal('fetch', mockFetch)

  const store = createAppStore()

  await store.dispatch(fetchProjects())

  expect(store.getState().projects.status).toBe('failed')

  await store.dispatch(fetchProjects())

  expect(store.getState().projects.status).toBe('succeeded')
  expect(store.getState().projects.items).toHaveLength(6)
  expect(store.getState().projects.error).toBeNull()
})

test('avoids fetching projects that are already loaded', async () => {
  const mockFetch = vi.fn().mockResolvedValue({
    ok: true,
    json: async () => projectData,
  })

  vi.stubGlobal('fetch', mockFetch)

  const store = createAppStore()

  await store.dispatch(fetchProjects())
  await store.dispatch(fetchProjects())

  expect(mockFetch).toHaveBeenCalledTimes(1)
})
