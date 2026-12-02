function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <p className="eyebrow">
          <span className="status-dot"></span>
          SOFTWARE ENGINEER & TECHNOLOGIST
        </p>

        <h1>
          Sibinandhan
          <span>Rajkumar.</span>
        </h1>

        <h2>
          Engineering ideas
          <br />
          into <span>impact.</span>
        </h2>

        <p className="hero-description">
          Exploring the intersection of software engineering,
          artificial intelligence and technology.
          Building ideas into meaningful experiences.
        </p>

        <div className="hero-actions">

          <a href="#projects" className="primary-button">
            Explore My Work <span>↗</span>
          </a>

          <a href="#contact" className="secondary-button">
            Let's Connect
          </a>

        </div>

        <div className="hero-bottom">
          <span>BASED IN INDIA</span>
          <span>BUILDING BEYOND LIMITS</span>
        </div>

      </div>

      {/* Abstract Visual */}

      <div className="hero-portrait">
  <div className="portrait-frame">
    <img
      src="/portrait.jpeg"
      alt="Sibinandhan Rajkumar"
    />
  </div>

  <div className="portrait-caption">
    <span>01 / THE PERSON BEHIND THE VISION</span>
    <span>SIBINANDHAN RAJKUMAR</span>
  </div>
</div>

    </section>
  )
}

export default Hero
