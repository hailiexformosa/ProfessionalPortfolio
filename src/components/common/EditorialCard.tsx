import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward'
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
    <a href={href} className={`editorial-card editorial-card--${variant}`}>
      <span className="editorial-card-label">
        {number} / {label}
      </span>

      <h2 className="editorial-card-title">{title}</h2>

      <ArrowOutwardIcon className="editorial-card-icon" />
    </a>
  )
}

export default EditorialCard
