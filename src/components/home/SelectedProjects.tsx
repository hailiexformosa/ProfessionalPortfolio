import { Link } from 'react-router-dom'
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { fetchProjects } from '../../features/projects/projectsSlice'
import ProjectCard from '../common/ProjectCard'
import PageLoader from '../common/PageLoader'
import './SelectedProjects.css'

function SelectedProjects() {
  const dispatch = useAppDispatch()

  const projects = useAppSelector((state) => state.projects.items)

  const status = useAppSelector((state) => state.projects.status)

  const error = useAppSelector((state) => state.projects.error)

  const featuredProjects = projects.filter((project) => project.featured)

  return (
    <section className="selected-projects" aria-labelledby="selected-projects-heading">
      <div className="selected-projects-meta">
        <span>03 / Selected Work</span>
        <span>2026 — 2027</span>
      </div>

      <h2 id="selected-projects-heading" className="selected-projects-title">
        Selected projects<span>.</span>
      </h2>

      <p className="selected-projects-tagline">A collection of ideas brought to life.</p>

      {status === 'idle' || status === 'loading' ? (
        <PageLoader />
      ) : status === 'failed' ? (
        <div className="selected-projects-feedback" role="alert">
          <h3>Unable to load featured projects.</h3>

          <p>{error}</p>

          <button type="button" onClick={() => void dispatch(fetchProjects())}>
            Try again
          </button>
        </div>
      ) : featuredProjects.length === 0 ? (
        <p className="selected-projects-feedback" role="status">
          No featured projects available.
        </p>
      ) : (
        <div className="selected-projects-grid">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} number={index + 1} />
          ))}
        </div>
      )}

      <div className="selected-projects-footer">
        <Link to="/projects">
          View all projects
          <ArrowOutwardIcon aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}

export default SelectedProjects
