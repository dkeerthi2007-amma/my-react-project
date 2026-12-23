function Certificates() {

  const certificates = [
    {
      title: "Climate Change",
      organization: "Indian School of Business (ISB)",
      year: "2025"
    },
    {
      title: "Career Guidance Session",
      organization: "E-Cell IIT Hyderabad & GradGuru",
      year: ""
    },
    {
      title: "TATA Crucible Campus Quiz",
      organization: "Tata Group via Unstop",
      year: "2025"
    }
  ];

  return (
    <section id="certificates" className="section">

      <h2>Certifications & Participation</h2>

      <div className="certificates-container">

        {certificates.map((item) => (
          <div
            className="certificate-card"
            key={item.title}
          >

            <h3>{item.title}</h3>

            <p>{item.organization}</p>

            <p>{item.year}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Certificates;