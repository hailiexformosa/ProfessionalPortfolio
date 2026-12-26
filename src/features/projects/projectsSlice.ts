import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Project } from '../../types/project'

type LoadingStatus = 'idle' | 'loading' | 'succeeded' | 'failed'

interface ProjectsState {
  items: Project[]
  selectedProjectId: string | null
  categoryFilter: string
  status: LoadingStatus
  error: string | null
}

const initialState: ProjectsState = {
  items: [],
  selectedProjectId: null,
  categoryFilter: 'All',
  status: 'idle',
  error: null,
}

export const fetchProjects = createAsyncThunk<
  Project[],
  void,
  { state: { projects: ProjectsState } }
>(
  'projects/fetchProjects',
  async () => {
    const response = await fetch(`${import.meta.env.BASE_URL}data/projects.json`)

    if (!response.ok) {
      throw new Error('Unable to load projects.')
    }

    const projects: Project[] = await response.json()

    return projects
  },
  {
    condition: (_, { getState }) => {
      const status = getState().projects.status

      return status !== 'loading' && status !== 'succeeded'
    },
  },
)

const projectsSlice = createSlice({
  name: 'projects',
  initialState,

  reducers: {
    setCategoryFilter(state, action: PayloadAction<string>) {
      state.categoryFilter = action.payload
    },

    setSelectedProject(state, action: PayloadAction<string | null>) {
      state.selectedProjectId = action.payload
    },

    resetFilters(state) {
      state.categoryFilter = 'All'
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })

      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })

      .addCase(fetchProjects.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message ?? 'An unexpected error occurred.'
      })
  },
})

export const { setCategoryFilter, setSelectedProject, resetFilters } = projectsSlice.actions

export default projectsSlice.reducer
