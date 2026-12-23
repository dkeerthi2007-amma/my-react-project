function Navbar() {
  return (
    <nav className="navbar">

      <h2>Keerthi.</h2>

      <div className="nav-links">

        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#education">Education</a>
        <a href="#certificates">Certificates</a>
        <a href="#achievements">Achievements</a>
        <a href="#contact">Contact</a>

        <a
          href={`${import.meta.env.BASE_URL}resume.pdf`}
          download="D_Keerthi_Resume.pdf"
          className="nav-resume"
        >
          Resume
        </a>

      </div>

    </nav>
  );
}

export default Navbar;