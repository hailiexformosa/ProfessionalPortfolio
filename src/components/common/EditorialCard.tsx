import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import './EditorialCard.css'

interface EditorialCardProps {
  number: string
  label: string
  title: string
  href: string
  variant: 'pink' | 'dark'
}

function EditorialCard({ number, label, title, href, variant }: EditorialCardProps) {
  return (
    <Link to={href} className={`editorial-card editorial-card--${variant}`}>
      <span className="editorial-card-label">
        {number} / {label}
      </span>

      <h2 className="editorial-card-title">{title}</h2>

      <ArrowUpRight className="editorial-card-icon" aria-hidden="true" />
    </Link>
  )
}

export default EditorialCard
