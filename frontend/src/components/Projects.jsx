
import { useEffect, useState } from 'react'

function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/projects`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch projects')
        }
        return response.json()
      })
      .then((data) => {
        setProjects(data.projects)
        setLoading(false)
      })
      .catch((error) => {
        console.error('Error:', error)
        setError('Unable to load projects.')
        setLoading(false)
      })
  }, [])

  return (
    <section className="projects" id="projects">
      <div className="projects-heading">
        <div>
          <p className="section-label">02 — SELECTED WORK</p>
          <h2>
            Ideas into
            <br />
            <span>reality.</span>
          </h2>
        </div>

        <p className="projects-intro">
          A selection of experiments, concepts and
          engineering projects driven by curiosity
          and the desire to build something meaningful.
        </p>
      </div>

      {loading && <p>Loading projects...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && (
        <div className="projects-grid">
          {projects.map((project) => (
            <article
              className="project-card"
              key={project.id}
            >
              <div className="project-visual">
                <span className="project-number">
                  {String(project.id).padStart(2, '0')}
                </span>

                <span className="project-symbol">◈</span>

                <span className="project-visual-caption">
                  {project.category}
                </span>
              </div>

              <div className="project-info">
                <div className="project-meta">
                  <span>{project.category}</span>
                  <span className="project-status">
                    {project.status}
                  </span>
                </div>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="projects-bottom">
        <span>SELECTED PROJECTS / 2026</span>
        <span>MORE EXPERIMENTS IN PROGRESS ↗</span>
      </div>
    </section>
  )
}

export default Projects
