import preview from '../../../.storybook/preview'
import { MemoryRouter } from 'react-router-dom'
import { expect } from 'storybook/test'
import type { Project } from '../../types/project'
import ProjectCard from './ProjectCard'

const spendly: Project = {
  id: 'spendly',
  title: 'Spendly',
  category: 'React',
  description:
    'A receipt-inspired personal finance application featuring animated receipts, budget notes and creative spending visualisations.',
  technologies: ['React', 'TypeScript', 'Vite', 'CSS'],
  image: '/images/projects/spendly/Spendly_Home.png',
  status: 'completed',
  featured: true,
}

const studyflow: Project = {
  id: 'studyflow',
  title: 'StudyFlow OS',
  category: 'React',
  description:
    'A retro operating system-inspired academic productivity application featuring assignment management, subject folders and progress monitoring.',
  technologies: ['React', 'TypeScript', 'Vite', 'CSS'],
  image: '/images/projects/studyflow/StudyFlow_Home.png',
  status: 'completed',
  featured: true,
}

const fitcheck: Project = {
  id: 'fitcheck',
  title: 'FitCheck',
  category: 'Full Stack & AI',
  description:
    'An AI-powered fashion assistant that analyses outfits and provides personalised styling recommendations.',
  technologies: ['ASP.NET Core MVC', 'C#', 'Cloudinary'],
  image: null,
  status: 'in-development',
  featured: true,
}

const plannedProject: Project = {
  id: 'example-project',
  title: 'Future Project',
  category: 'Creative Computing',
  description:
    'An illustrative project demonstrating the planned status of the reusable project card.',
  technologies: ['React', 'TypeScript'],
  image: null,
  status: 'planned',
  featured: false,
}

const meta = preview.meta({
  title: 'Portfolio/ProjectCard',

  component: ProjectCard,

  tags: ['autodocs'],

  decorators: [
    (Story) => (
      <MemoryRouter>
        <div
          style={{
            width: '100%',
            maxWidth: '640px',
            margin: '0 auto',
          }}
        >
          <Story />
        </div>
      </MemoryRouter>
    ),
  ],

  args: {
    project: spendly,
    number: 1,
  },

  argTypes: {
    project: {
      control: 'object',
      description: 'Project information displayed inside the card.',
    },
    number: {
      control: {
        type: 'number',
        min: 1,
        max: 99,
        step: 1,
      },
      description: 'Editorial project number.',
    },
  },

  parameters: {
    docs: {
      description: {
        component:
          'A reusable editorial project card displaying a project preview, category, title, description and development status. The entire card links to its individual project detail page.',
      },
    },
  },
})

export const CompletedSpendly = meta.story({
  args: {
    project: spendly,
    number: 1,
  },
})

export const CompletedStudyFlow = meta.story({
  args: {
    project: studyflow,
    number: 2,
  },
})

export const InDevelopment = meta.story({
  args: {
    project: fitcheck,
    number: 3,
  },
})

export const Planned = meta.story({
  args: {
    project: plannedProject,
    number: 4,
  },
})

export const LightMode = meta.story({
  args: {
    project: spendly,
    number: 1,
  },

  globals: {
    theme: 'light',
  },
})

export const Mobile = meta.story({
  args: {
    project: studyflow,
    number: 2,
  },

  globals: {
    viewport: {
      value: 'mobile',
      isRotated: false,
    },
  },
})

export const HoverInteraction = meta.story({
  args: {
    project: spendly,
    number: 1,
  },

  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole('link')

    await userEvent.hover(link)

    await expect(link).toHaveAttribute('href', '/projects/spendly')
  },
})

export const KeyboardFocus = meta.story({
  args: {
    project: studyflow,
    number: 2,
  },

  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole('link')

    await userEvent.tab()

    await expect(link).toHaveFocus()

    await expect(link).toHaveAttribute('href', '/projects/studyflow')
  },
})
