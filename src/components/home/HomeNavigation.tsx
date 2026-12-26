import EditorialCard from '../common/EditorialCard'
import './HomeNavigation.css'

function HomeNavigation() {
  return (
    <nav className="home-navigation" aria-label="Explore portfolio">
      <EditorialCard
        number="01"
        label="Portfolio"
        title="Explore my work."
        href="/projects"
        variant="pink"
      />

      <EditorialCard
        number="02"
        label="About me"
        title="Behind the code."
        href="/about"
        variant="dark"
      />
    </nav>
  )
}

export default HomeNavigation
