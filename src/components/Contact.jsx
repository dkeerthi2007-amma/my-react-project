function Contact() {
  return (
    <section id="contact" className="section">

      <h2>Contact Me</h2>

      <p>
        Feel free to connect with me
        for collaborations, internships
        and learning opportunities.
      </p>

      <div className="contact-info">

        <p>
          Email:
          {" "}
          <a href="mailto:25011cseai0073@aiml.suh.edu.in">
            25011cseai0073@aiml.suh.edu.in
          </a>
        </p>

        <p>Location: Hyderabad, India</p>

        <a
          href="https://www.linkedin.com/in/d-keerthi-423752396"
          target="_blank"
          rel="noopener noreferrer"
          className="linkedin-btn"
        >
          Connect on LinkedIn
        </a>

      </div>

    </section>
  );
}

export default Contact;