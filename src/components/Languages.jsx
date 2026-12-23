function Languages() {

  const languages = [
    "English",
    "Telugu",
    "Tamil",
    "Hindi"
  ];

  return (
    <section id="languages" className="section">

      <h2>Languages</h2>

      <div className="skills-container">

        {languages.map((language) => (
          <div
            className="skill-card"
            key={language}
          >
            {language}
          </div>
        ))}

      </div>

    </section>
  );
}

export default Languages;