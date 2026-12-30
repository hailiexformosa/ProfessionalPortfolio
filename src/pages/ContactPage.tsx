import ContactForm from '../features/contact/ContactForm'
import '../styles/pages.css'
import './ContactPage.css'

function ContactPage() {
  return (
    <section className="page-section contact-page" aria-labelledby="contact-heading">
      <span className="page-eyebrow">03 / Contact</span>

      <h1 id="contact-heading" className="page-title">
        Get in touch<span>.</span>
      </h1>

      <p className="page-tagline">Every great idea starts with a conversation.</p>

      <div className="contact-layout">
        <div className="contact-information">
          <span className="contact-section-label">01 / Let's connect</span>

          <h2 className="contact-information-title">
            Let's create something<span>.</span>
          </h2>

          <p className="contact-information-description">
            Interested in collaborating, discussing a project or exploring professional
            opportunities? I'd love to hear from you.
          </p>

          <div className="contact-information-item">
            <span>Based in</span>
            <p>Malta</p>
          </div>

          <div className="contact-information-item">
            <span>Focus</span>
            <p>Creative Computing</p>
          </div>

          <div className="contact-information-item">
            <span>Availability</span>

            <p className="contact-availability">
              <span className="contact-availability-dot" aria-hidden="true" />
              Open to opportunities
            </p>
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  )
}

export default ContactPage
