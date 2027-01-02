import '../styles/pages.css'
import './AboutPage.css'

const skills = [
  {
    number: '01',
    title: 'Programming Languages',
    technologies: ['Java', 'C++', 'C#', 'Python', 'JavaScript', 'TypeScript', 'PHP'],
  },
  {
    number: '02',
    title: 'Web Development',
    technologies: [
      'HTML & CSS',
      'React',
      'Angular',
      'Vue.js',
      'Node.js',
      'ASP.NET Core MVC',
      'Bootstrap',
    ],
  },
  {
    number: '03',
    title: 'Databases & Backend',
    technologies: ['SQL', 'SQL Server', 'MySQL', 'Firebase'],
  },
  {
    number: '04',
    title: 'XR & Game Development',
    technologies: ['Unity', 'OpenXR', 'XR Interaction Toolkit'],
  },
  {
    number: '05',
    title: 'AI & Computer Vision',
    technologies: ['OpenCV', 'NumPy', 'AI Integration', 'Image Processing'],
  },
  {
    number: '06',
    title: 'Creative & Development Tools',
    technologies: [
      'Blender',
      '3D Modelling',
      'Figma',
      'Adobe Illustrator',
      'Git & GitHub',
      'Visual Studio Code',
      'Automated Testing',
    ],
  },
]

function AboutPage() {
  return (
    <section className="page-section about-page" aria-labelledby="about-heading">
      <span className="page-eyebrow">01 / About me</span>

      <h1 id="about-heading" className="page-title">
        Behind the code<span>.</span>
      </h1>

      <p className="page-tagline">A creative mind with a technical curiosity.</p>

      <p className="page-description">
        I am Hailie Jade Formosa, a Creative Computing student based in Malta with a strong interest
        in technology, creativity and digital design. My studies have allowed me to combine my
        creative interests with technical skills to develop engaging and functional digital
        experiences.
      </p>

      <section className="about-creativity" aria-labelledby="creativity-heading">
        <div className="about-statement">
          <span className="about-statement-label">01 / My approach</span>

          <h2 id="creativity-heading">
            Creativity
            <br />
            without
            <br />
            boundaries.
          </h2>
        </div>

        <div className="about-creativity-content">
          <p>
            I enjoy exploring new technologies, experimenting with different ideas and finding
            creative solutions to problems. My interests span web development, artificial
            intelligence, extended reality and computer vision.
          </p>

          <p>
            I value originality and attention to detail, aiming to create projects that are both
            technically functional and visually distinctive.
          </p>
        </div>
      </section>

      <section className="about-skills" aria-labelledby="skills-heading">
        <div className="about-section-meta">
          <span>02 / Technical background</span>
          <span>Always learning</span>
        </div>

        <h2 id="skills-heading" className="about-section-title">
          Technical skills &amp; experience<span>.</span>
        </h2>

        <p className="about-skills-description">
          Throughout my studies and projects, I have gained experience with a range of programming
          languages, frameworks, development environments and creative tools.
        </p>

        <div className="about-skills-grid">
          {skills.map((skill) => (
            <article key={skill.number} className="about-skill-card">
              <span className="about-skill-number">{skill.number} /</span>

              <h3>{skill.title}</h3>

              <ul className="about-skill-technologies">
                {skill.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="about-future" aria-labelledby="future-heading">
        <div className="about-section-meta">
          <span>03 / The future</span>
        </div>

        <h2 id="future-heading" className="about-section-title">
          Looking ahead<span>.</span>
        </h2>

        <p>
          I look forward to expanding my knowledge, developing my skills and exploring professional
          opportunities that allow me to combine creativity with technology.
        </p>
      </section>
    </section>
  )
}

export default AboutPage
