function Skills() {

  const technicalSkills = [
    "C Programming",
    "Python",
    "Java",
    "HTML",
    "CSS",
    "JavaScript",
    "React"
  ];

  const softSkills = [
    "Communication",
    "Teamwork",
    "Creativity",
    "Problem Solving",
    "Positive Attitude",
    "Responsibility",
    "Time Management",
    "Willingness to Learn",
    "Discipline"
  ];

  return (
    <section id="skills" className="section">

      <h2>Technical Skills</h2>

      <div className="skills-container">

        {technicalSkills.map((skill) => (
          <div className="skill-card" key={skill}>
            {skill}
          </div>
        ))}

      </div>

      <h2 className="sub-heading">Soft Skills</h2>

      <div className="skills-container">

        {softSkills.map((skill) => (
          <div className="skill-card" key={skill}>
            {skill}
          </div>
        ))}

      </div>

    </section>
  );
}

export default Skills;