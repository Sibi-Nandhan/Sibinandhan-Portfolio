
const experiences = [
  {
    number: '01',
    period: 'THE FOUNDATION',
    type: 'ENGINEERING',
    title: 'Software Engineering',
    organisation: 'Building the fundamentals',
    description:
      'Developing strong foundations in computer science, software architecture, problem-solving and modern application development.',
    technologies: ['C', 'Java', 'Python', 'DSA'],
  },
  {
    number: '02',
    period: 'THE EXPLORATION',
    type: 'ARTIFICIAL INTELLIGENCE',
    title: 'AI & Intelligent Systems',
    organisation: 'Exploring emerging technologies',
    description:
      'Experimenting with artificial intelligence, machine learning, local AI systems and the possibilities of intelligent software.',
    technologies: ['Python', 'Machine Learning', 'LLMs', 'AI'],
  },
  {
    number: '03',
    period: 'THE VISION',
    type: 'GLOBAL ENGINEERING',
    title: 'Technology Leadership',
    organisation: 'The next frontier',
    description:
      'A long-term ambition to engineer products at global scale, collaborate with exceptional teams and turn ambitious ideas into meaningful technology.',
    technologies: ['System Design', 'Cloud', 'Research', 'Innovation'],
  },
]

function Experience() {
  return (
    <section className="experience" id="experience">

      <div className="experience-heading">
        <p className="section-label">
          03 — THE JOURNEY
        </p>

        <h2>
          Built through
          <br />
          <span>experience.</span>
        </h2>

        <p className="experience-intro">
          Every ambition begins with curiosity.
          Every achievement begins with the willingness
          to learn, experiment and build.
        </p>
      </div>

      <div className="experience-timeline">

        {experiences.map((item) => (
          <article className="experience-item" key={item.number}>

            <div className="timeline-marker">
              <span>{item.number}</span>
            </div>

            <div className="experience-card">

              <div className="experience-card-top">
                <span>{item.period}</span>
                <span>{item.type}</span>
              </div>

              <h3>{item.title}</h3>

              <h4>{item.organisation}</h4>

              <p>{item.description}</p>

              <div className="experience-technologies">
                {item.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

            </div>

          </article>
        ))}

      </div>

      <div className="experience-footer">
        <span>LEARN. BUILD. EVOLVE.</span>
        <span>THE JOURNEY CONTINUES ↗</span>
      </div>

    </section>
  )
}

export default Experience
