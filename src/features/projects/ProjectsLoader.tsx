import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { fetchProjects } from './projectsSlice'

function ProjectsLoader() {
  const dispatch = useAppDispatch()

  const status = useAppSelector((state) => state.projects.status)

  useEffect(() => {
    if (status === 'idle') {
      void dispatch(fetchProjects())
    }
  }, [dispatch, status])

  return null
}

export default ProjectsLoader
