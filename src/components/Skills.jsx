function Skills() {
  const skills = [
  {
    icon: "☕",
    title: "Java",
    description: "Backend Development"
  },

  {
    icon: "🍃",
    title: "Spring Boot",
    description: "Java Framework"
  },

  {
    icon: "⚛️",
    title: "React",
    description: "Frontend Library"
  },

  {
    icon: "🐘",
    title: "PostgreSQL",
    description: "Relational Database"
  },

  {
    icon: "🐳",
    title: "Docker",
    description: "Containerization"
  },

  {
    icon: "☸️",
    title: "Kubernetes",
    description: "Container Orchestration"
  },

  {
    icon: "☁️",
    title: "AWS",
    description: "Cloud Services"
  },

  {
    icon: "🔧",
    title: "Git",
    description: "Version Control"
  },

  {
    icon: "📌",
    title: "Agile",
    description: "Project Methodologies"
  }
];

  return (
    <div>
      <section className="skills-section" id="skills">
        <h1>My Skills</h1>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              <h2>{skill.icon}</h2>

              <h3>{skill.title}</h3>

              <p>{skill.description}</p>

            </div>
          ))}
        </div>
      </section>

      <ul></ul>
    </div>
  );
}
export default Skills;
