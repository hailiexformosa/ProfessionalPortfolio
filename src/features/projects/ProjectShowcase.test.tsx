import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { Project } from '../../types/project'
import { ProjectShowcase } from './ProjectShowcase'

const baseProject: Project = {
  id: 'spendly',
  title: 'Spendly',
  category: 'React',
  description: 'A receipt-inspired personal finance application.',
  technologies: ['React', 'TypeScript', 'Vite'],
  image: null,
  status: 'completed',
  featured: true,
}

const showcaseProject: Project = {
  ...baseProject,
  liveUrl: 'https://spendly-smoky-kappa.vercel.app/',
  githubUrl: 'https://github.com/hailiexformosa/Spendly',
  gallery: [
    {
      src: '/images/projects/spendly/Spendly_Dashboard.png',
      alt: 'Spendly financial dashboard',
      caption: '01 / Financial dashboard',
    },
    {
      src: '/images/projects/spendly/Spendly_SpendingBreakdown.png',
      alt: 'Spendly spending visualisation',
      caption: '02 / Spending visualisation',
    },
  ],
}

describe('ProjectShowcase', () => {
  it('does not render an empty showcase', () => {
    const { container } = render(<ProjectShowcase project={baseProject} />)

    expect(container).toBeEmptyDOMElement()
  })

  it('displays the showcase heading', () => {
    render(<ProjectShowcase project={showcaseProject} />)

    expect(
      screen.getByRole('heading', {
        name: 'Behind the design.',
      }),
    ).toBeInTheDocument()
  })

  it('displays the correct live website link', () => {
    render(<ProjectShowcase project={showcaseProject} />)

    const link = screen.getByRole('link', {
      name: /visit spendly live website/i,
    })

    expect(link).toHaveAttribute('href', showcaseProject.liveUrl)

    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('displays the correct GitHub repository link', () => {
    render(<ProjectShowcase project={showcaseProject} />)

    const link = screen.getByRole('link', {
      name: /view spendly github repository/i,
    })

    expect(link).toHaveAttribute('href', showcaseProject.githubUrl)

    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('renders gallery images with accessible alternative text and captions', () => {
    render(<ProjectShowcase project={showcaseProject} />)

    expect(screen.getAllByRole('img')).toHaveLength(2)

    expect(
      screen.getByRole('img', {
        name: 'Spendly financial dashboard',
      }),
    ).toHaveAttribute('src', '/images/projects/spendly/Spendly_Dashboard.png')

    expect(screen.getByText('Financial dashboard')).toBeInTheDocument()

    expect(screen.getByText('Spending visualisation')).toBeInTheDocument()
  })

  it('renders a gallery without requiring external links', () => {
    const galleryOnlyProject: Project = {
      ...baseProject,
      gallery: showcaseProject.gallery,
    }

    render(<ProjectShowcase project={galleryOnlyProject} />)

    expect(screen.getAllByRole('img')).toHaveLength(2)
    expect(screen.queryAllByRole('link')).toHaveLength(0)
  })
})
