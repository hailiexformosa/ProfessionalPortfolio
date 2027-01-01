import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../../types/project'
import './ProjectShowcase.css'

interface ProjectShowcaseProps {
  project: Project
}

export function ProjectShowcase({ project }: ProjectShowcaseProps) {
  const hasLinks = Boolean(project.liveUrl || project.githubUrl)
  const gallery = project.gallery ?? []

  if (!hasLinks && gallery.length === 0) {
    return null
  }

  return (
    <section className="project-showcase" aria-labelledby="project-showcase-heading">
      <div className="project-showcase-header">
        <span className="project-showcase-eyebrow">01 / Project showcase</span>

        <h2 id="project-showcase-heading">
          Behind the design<span>.</span>
        </h2>

        <p>
          A closer look at the experience, interface and creative direction behind {project.title}.
        </p>
      </div>

      {hasLinks && (
        <div className="project-showcase-links">
          {project.liveUrl && (
            <a
              className="project-showcase-link project-showcase-link--primary"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.title} live website (opens in a new tab)`}
            >
              Explore live website
              <ArrowUpRight aria-hidden="true" />
            </a>
          )}

          {project.githubUrl && (
            <a
              className="project-showcase-link project-showcase-link--secondary"
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} GitHub repository (opens in a new tab)`}
            >
              View source code
              <ArrowUpRight aria-hidden="true" />
            </a>
          )}
        </div>
      )}

      {gallery.length > 0 && (
        <div className="project-showcase-gallery">
          {gallery.map((image, index) => (
            <figure key={image.src} className="project-showcase-figure">
              <div className="project-showcase-image">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                  width="1200"
                  height="675"
                />
              </div>

              <figcaption>
                <span className="project-showcase-number">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <span>{image.caption.replace(/^\d+\s*\/\s*/, '')}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  )
}
