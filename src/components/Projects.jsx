function Projects() {
  const projects = [
    {
      name: "Portfolio Website",
      description: "A personal website built using React."
    },
    {
      name: "Student Management System",
      description: "A simple application to manage student details."
    },
    {
      name: "AI Project",
      description: "An AI-based project to solve real-world problems."
    }
  ];

  return (
    <section id="projects" className="section">
      <h2>My Projects</h2>

      <div className="projects-container">
        {projects.map((project) => (
          <div className="project-card" key={project.name}>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;