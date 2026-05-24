import ProjectCard from "../components/ProjectCard";
function Projects() {
  const projects = [
    {
      title: "Portfolio Website",

      tech: "React + CSS",

      description: "Personal developer portfolio website.",

      github: "https://github.com/",

      live: "https://example.com",
    },

    {
      title: "Notes Manager",

      tech: "React + Spring Boot",

      description: "Full stack notes management application.",

      github: "https://github.com/",

      live: "https://example.com",
    },

    {
      title: "URL Shortener",

      tech: "Spring Boot + PostgreSQL",

      description: "Generate short URLs with analytics.",

      github: "https://github.com/",

      live: "https://example.com",
    },
  ];
  return (
    <div>
      <section className="projects-section" id="projects">
        <h1>Projects</h1>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              tech={project.tech}
              description={project.description}
              github={project.github}
              live={project.live}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
export default Projects;
