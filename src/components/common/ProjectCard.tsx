import { Link } from 'react-router-dom'
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward'
import type { Project } from '../../types/project'
import './ProjectCard.css'

interface ProjectCardProps {
  project: Project
  number: number
}

function ProjectCard({ project, number }: ProjectCardProps) {
  return (
    <article className="project-card">
      <Link to={`/projects/${project.id}`} className="project-card-link">
        <div className="project-card-visual">
          {project.image ? (
            <img src={project.image} alt={`${project.title} project preview`} />
          ) : (
            <div className="project-card-placeholder">
              <span>{project.title}.</span>
            </div>
          )}
        </div>

        <div className="project-card-content">
          <span className="project-card-category">
            {String(number).padStart(2, '0')} / {project.category}
          </span>

          <div className="project-card-heading">
            <h3>{project.title}</h3>
            <ArrowOutwardIcon />
          </div>

          <p className="project-card-description">{project.description}</p>

          <span className="project-card-status">{project.status.replace('-', ' ')}</span>
        </div>
      </Link>
    </article>
  )
}

export default ProjectCard
