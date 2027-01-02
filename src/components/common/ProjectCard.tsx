import { memo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../../types/project'
import './ProjectCard.css'

interface ProjectCardProps {
  project: Project
  number: number
  headingLevel?: 2 | 3
}

function ProjectCard({ project, number, headingLevel = 3 }: ProjectCardProps) {
  const Heading = `h${headingLevel}` as const

  return (
    <article className="project-card">
      <Link to={`/projects/${project.id}`} className="project-card-link">
        <div className="project-card-visual">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} project preview`}
              loading="lazy"
              decoding="async"
              width="1200"
              height="675"
            />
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
            <Heading>{project.title}</Heading>
            <ArrowUpRight aria-hidden="true" />
          </div>

          <p className="project-card-description">{project.description}</p>

          <span className="project-card-status">{project.status.replace('-', ' ')}</span>
        </div>
      </Link>
    </article>
  )
}

export default memo(ProjectCard)
