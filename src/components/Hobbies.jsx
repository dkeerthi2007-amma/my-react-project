function Hobbies() {

  const hobbies = [
    "Reading Books",
    "Drawing and Painting",
    "Rangoli Designing",
    "Playing Chess",
    "Playing Badminton"
  ];

  return (
    <section id="hobbies" className="section">

      <h2>Hobbies & Interests</h2>

      <div className="skills-container">

        {hobbies.map((hobby) => (
          <div className="skill-card" key={hobby}>
            {hobby}
          </div>
        ))}

      </div>

    </section>
  );
}

export default Hobbies;