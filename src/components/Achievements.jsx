function Achievements() {

  const achievements = [
    {
      title: "Problem Solver – Gold Badge",
      description:
        "Awarded for logical thinking and problem-solving skills."
    },
    {
      title: "Doodle Art Competition",
      description:
        "Recognized for participation and creativity."
    },
    {
      title: "Fireless Cooking Competition",
      description:
        "Participated in a creative cooking competition."
    }
  ];

  return (
    <section id="achievements" className="section">

      <h2>Achievements & Awards</h2>

      <div className="projects-container">

        {achievements.map((item) => (
          <div
            className="project-card"
            key={item.title}
          >

            <h3>{item.title}</h3>
            <p>{item.description}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Achievements;