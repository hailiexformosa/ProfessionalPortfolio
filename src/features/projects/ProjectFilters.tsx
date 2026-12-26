import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { setCategoryFilter } from './projectsSlice'
import './ProjectFilters.css'

interface ProjectFiltersProps {
  categories: string[]
}

function ProjectFilters({ categories }: ProjectFiltersProps) {
  const dispatch = useAppDispatch()

  const selectedCategory = useAppSelector((state) => state.projects.categoryFilter)

  return (
    <div className="project-filters" role="group" aria-label="Filter projects by category">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={`project-filter ${selectedCategory === category ? 'is-active' : ''}`}
          aria-pressed={selectedCategory === category}
          onClick={() => dispatch(setCategoryFilter(category))}
        >
          {category}
        </button>
      ))}
    </div>
  )
}

export default ProjectFilters
