function Skills() {
  const skills = [
    { name: "React", color: "#61DBFB" },
    { name: "JavaScript", color: "#F0DB4F" },
    { name: "HTML5", color: "#E34F26" },
    { name: "CSS3", color: "#264DE4" },
    { name: "Bootstrap", color: "#7952B3" },
    { name: "Git", color: "#F05032" },
  ];

  return (
    <section id="skills" className="section">

      <h2>Skills</h2>

      <div className="skills">

        {skills.map((skill, index) => (
          <div
            className="skill-card"
            key={index}
            style={{ borderTop: `4px solid ${skill.color}` }}
          >
            <span>{skill.name}</span>
          </div>
        ))}

      </div>

    </section>
  );
}

export default Skills;