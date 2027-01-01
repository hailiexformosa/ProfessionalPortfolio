import { useAppDispatch, useAppSelector } from '../app/hooks'
import { fetchProjects, resetFilters } from '../features/projects/projectsSlice'
import ProjectFilters from '../features/projects/ProjectFilters'
import LayoutToggle from '../features/theme/LayoutToggle'
import ProjectCard from '../components/common/ProjectCard'
import PageLoader from '../components/common/PageLoader'
import '../styles/pages.css'
import './ProjectsPage.css'

function ProjectsPage() {
  const dispatch = useAppDispatch()

  const projects = useAppSelector((state) => state.projects.items)
  const status = useAppSelector((state) => state.projects.status)
  const error = useAppSelector((state) => state.projects.error)
  const selectedCategory = useAppSelector((state) => state.projects.categoryFilter)
  const layout = useAppSelector((state) => state.theme.layout)

  const categories = ['All', ...new Set(projects.map((project) => project.category))]

  const filteredProjects = projects.filter(
    (project) => selectedCategory === 'All' || project.category === selectedCategory,
  )

  return (
    <section className="page-section projects-page" aria-labelledby="projects-heading">
      <span className="page-eyebrow">02 / Portfolio</span>

      <h1 id="projects-heading" className="page-title">
        My projects<span>.</span>
      </h1>

      <p className="page-tagline">From curiosity to creation.</p>

      <p className="page-description">
        Explore my work across web development, artificial intelligence, extended reality, game
        development and computer vision.
      </p>

      {status === 'idle' || status === 'loading' ? (
        <PageLoader />
      ) : status === 'failed' ? (
        <div className="projects-feedback" role="alert">
          <h2>Unable to load projects.</h2>
          <p>{error}</p>
          <button
            type="button"
            className="projects-retry"
            onClick={() => void dispatch(fetchProjects())}
          >
            Try again
          </button>
        </div>
      ) : projects.length === 0 ? (
        <div className="projects-feedback" role="status">
          <h2>No projects available.</h2>
          <p>Please check back later.</p>
        </div>
      ) : (
        <>
          <div className="projects-toolbar">
            <ProjectFilters categories={categories} />
            <LayoutToggle />
          </div>

          <div className="projects-gallery-meta">
            <span>Selected portfolio / 2026 - 2027</span>

            <span role="status" aria-live="polite">
              Showing {filteredProjects.length} of {projects.length} projects
            </span>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="projects-feedback">
              <h2>No matching projects.</h2>
              <p>Try selecting a different category.</p>
              <button
                type="button"
                className="projects-retry"
                onClick={() => dispatch(resetFilters())}
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className={`projects-gallery projects-gallery--${layout}`}>
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  number={index + 1}
                  headingLevel={2}
                />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  )
}

export default ProjectsPage
