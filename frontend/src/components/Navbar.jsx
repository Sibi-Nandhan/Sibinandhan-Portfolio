
function Navbar() {
  return (
    <header className="navbar">
      <a href="#home" className="brand">
        SIBINANDHAN <span>RAJKUMAR</span>
      </a>

      <nav className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>

        <a href="#contact" className="contact-button">
          Contact <span>↗</span>
        </a>
      </nav>
    </header>
  )
}

export default Navbar
