
import { useState } from 'react'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)
    setStatus('')

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong.')
      }

      setStatus('success: ' + data.message)

      setFormData({
        name: '',
        email: '',
        message: ''
      })

    } catch (error) {
      setStatus('error: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="contact" id="contact">
      <p className="section-label">04 — LET'S CONNECT</p>

      <div className="contact-heading">
        <h2>
          Have an idea?
          <br />
          <span>Let's build it.</span>
        </h2>

        <p>
          Great ideas begin with conversations.
          Whether it's a collaboration, an opportunity
          or simply an interesting discussion,
          I'd love to hear from you.
        </p>
      </div>

      <div className="contact-content">
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">YOUR NAME</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">EMAIL ADDRESS</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">YOUR MESSAGE</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Tell me what you're thinking..."
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="contact-submit"
            disabled={loading}
          >
            {loading ? 'Sending...' : 'Send Message'}
            <span>↗</span>
          </button>

          {status && (
            <p
              className="form-status"
              style={{
                color: status.startsWith('success:') ? '#4caf50' : '#e57373'
              }}
            >
              {status.replace('success: ', '').replace('error: ', '')}
            </p>
          )}
        </form>

        <div className="contact-details">
          <div>
            <span className="contact-detail-label">DIRECT EMAIL</span>
            <p>YOUR EMAIL ADDRESS</p>
          </div>

          <div>
            <span className="contact-detail-label">LOCATION</span>
            <p>INDIA</p>
          </div>

          <div>
            <span className="contact-detail-label">SOCIAL</span>
            <p>LINKEDIN · GITHUB</p>
          </div>
        </div>
      </div>

      <div className="contact-footer">
        <span>SIBINANDHAN RAJKUMAR</span>
        <span>ENGINEERING IDEAS INTO IMPACT.</span>
        <span>© 2026</span>
      </div>
    </section>
  )
}

export default Contact
