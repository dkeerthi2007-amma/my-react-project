function Home() {
  return (
    <section id="home" className="home">

      <div className="home-content">

        <p className="intro">Hello, I'm</p>

        <h1>D. Keerthi</h1>

        <h2>AI & ML Enthusiast</h2>

        <p className="description">
          I am a B.Tech Computer Science
          Engineering student specializing
          in Artificial Intelligence and
          Machine Learning at Sreenidhi
          University, Hyderabad.

          I am passionate about programming,
          web development and solving
          real-world problems through
          innovative technology.
        </p>

        <div className="home-buttons">

          <a href="#projects" className="btn">
            View My Projects
          </a>

          <a
            href={`${import.meta.env.BASE_URL}resume.pdf`}
            download="D_Keerthi_Resume.pdf"
            className="resume-btn"
          >
            Download Resume
          </a>

          <a
            href="https://www.linkedin.com/in/d-keerthi-423752396"
            target="_blank"
            rel="noopener noreferrer"
            className="linkedin-btn"
          >
            LinkedIn
          </a>

        </div>

      </div>

      <div className="profile-container">

        <img
          src={`${import.meta.env.BASE_URL}profile.jpg`}
          alt="D. Keerthi"
          className="profile-image"
        />

      </div>

    </section>
  );
}

export default Home;