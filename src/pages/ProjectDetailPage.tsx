import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { fetchProjects, setSelectedProject } from '../features/projects/projectsSlice'
import { ProjectShowcase } from '../features/projects/ProjectShowcase'
import PageLoader from '../components/common/PageLoader'
import NotFoundPage from './NotFoundPage'
import '../styles/pages.css'
import './ProjectsPage.css'

function ProjectDetailPage() {
  const { projectId } = useParams()

  const dispatch = useAppDispatch()

  const projects = useAppSelector((state) => state.projects.items)

  const status = useAppSelector((state) => state.projects.status)

  const error = useAppSelector((state) => state.projects.error)

  const project = projects.find((item) => item.id === projectId)

  const selectedId = project?.id ?? null

  useEffect(() => {
    dispatch(setSelectedProject(selectedId))

    return () => {
      dispatch(setSelectedProject(null))
    }
  }, [dispatch, selectedId])

  if (status === 'idle' || status === 'loading') {
    return <PageLoader />
  }

  if (status === 'failed') {
    return (
      <section className="page-section">
        <Link to="/projects" className="project-back-link">
          <ArrowBackIcon aria-hidden="true" />
          Back to projects
        </Link>

        <div className="projects-feedback" role="alert">
          <h1>Unable to load project.</h1>

          <p>{error}</p>

          <button
            type="button"
            className="projects-retry"
            onClick={() => void dispatch(fetchProjects())}
          >
            Try again
          </button>
        </div>
      </section>
    )
  }

  if (!project) {
    return <NotFoundPage />
  }

  return (
    <section className="page-section project-detail">
      <Link to="/projects" className="project-back-link">
        <ArrowBackIcon aria-hidden="true" />
        Back to projects
      </Link>

      <span className="page-eyebrow">Portfolio / {project.category}</span>

      <h1 className="page-title">
        {project.title}
        <span>.</span>
      </h1>

      <p className="page-tagline">{project.category}</p>

      <span className="project-detail-status">{project.status.replace('-', ' ')}</span>

      <div className="project-detail-visual">
        {project.image ? (
          <img src={project.image} alt={`${project.title} project preview`} />
        ) : (
          <div className="project-detail-placeholder">
            <span>{project.title}.</span>
          </div>
        )}
      </div>

      <div className="project-detail-information">
        <div>
          <h2>Project overview</h2>

          <p>{project.description}</p>
        </div>

        <div>
          <h2>Technologies</h2>

          <ul className="project-detail-technologies">
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </div>
      </div>

      <ProjectShowcase project={project} />
    </section>
  )
}

export default ProjectDetailPage
