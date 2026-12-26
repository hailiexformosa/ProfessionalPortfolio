export interface Project {
  id: string
  title: string
  category: string
  description: string
  technologies: string[]
  image: string | null
  status: 'in-development' | 'completed' | 'planned'
  featured: boolean
}
