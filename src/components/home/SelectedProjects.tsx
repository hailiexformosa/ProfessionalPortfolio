import { Link } from 'react-router-dom'
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward'
import ProjectCard from '../common/ProjectCard'
import projectData from '../../data/projects.json'
import type { Project } from '../../types/project'
import './SelectedProjects.css'

function SelectedProjects() {
  const projects = projectData as Project[]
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

      <div className="selected-projects-grid">
        {featuredProjects.map((project, index) => (
          <ProjectCard key={project.id} project={project} number={index + 1} />
        ))}
      </div>

      <div className="selected-projects-footer">
        <Link to="/projects" className="selected-projects-link">
          View all projects
          <ArrowOutwardIcon />
        </Link>
      </div>
    </section>
  )
}

export default SelectedProjects
