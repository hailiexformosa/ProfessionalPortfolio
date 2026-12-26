import { Link, useParams } from 'react-router-dom'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import projectData from '../data/projects.json'
import type { Project } from '../types/project'
import NotFoundPage from './NotFoundPage'
import '../styles/pages.css'

function ProjectDetailPage() {
  const { projectId } = useParams()
  const projects = projectData as Project[]

  const project = projects.find((item) => item.id === projectId)

  if (!project) {
    return <NotFoundPage />
  }

  return (
    <section className="page-section project-detail">
      <Link to="/projects" className="project-back-link">
        <ArrowBackIcon />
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
          <div className="project-detail-placeholder">{project.title}.</div>
        )}
      </div>

      <div className="project-detail-information">
        <div>
          <h2>Project overview</h2>

          <p className="page-description">{project.description}</p>
        </div>

        <div>
          <h2>Technologies</h2>

          <ul className="project-technologies">
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default ProjectDetailPage
