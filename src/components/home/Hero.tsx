import heroImage from '../../assets/images/hero-coding.png'
import './Hero.css'

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-meta">
        <span>Independent Portfolio</span>
        <span>2026 / 27</span>
      </div>

      <h1 id="hero-heading" className="hero-title">
        Hailie Jade Formosa
      </h1>

      <p className="hero-tagline">Where creativity meets technology.</p>

      <img
        className="hero-image"
        src={heroImage}
        alt="Black-and-white close-up of hands typing on an illuminated keyboard beside a programming screen"
      />

      <div className="hero-caption">
        <span>Creative Computing Student</span>
      </div>
    </section>
  )
}

export default Hero
