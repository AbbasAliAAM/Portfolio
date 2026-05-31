import ProjectCard from "../components/ProjectCard";
import { useState, useEffect } from "react";
function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectCategory, setSelectCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 2;
  const lastProjectIndex = currentPage * projectsPerPage;
  const firstProjectIndex = lastProjectIndex - projectsPerPage;

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }, []);
  function handleFilter(category) {
    setLoading(true);
    setError(false);
    setTimeout(() => {
      const randomFail = Math.random() < 0.3; //30 Percentahe that it will fail
      // Error handling
      if (randomFail) {
        setLoading(false);
        setError(true);
        return;
      }
      setSelectCategory(category);

      setLoading(false);
    }, 1000);
  }

  const [searchTerm, setSearchTerm] = useState("");
  const projects = [
    {
      title: "Portfolio Website",

      tech: "React + CSS",
      category: "Frontend",

      description: "Personal developer portfolio website.",

      github: "https://github.com/",

      live: "https://example.com",
    },

    {
      title: "Notes Manager",

      tech: "React + Spring Boot",
      category: "Full Stack",

      description: "Full stack notes management application.",

      github: "https://github.com/",

      live: "https://example.com",
    },

    {
      title: "URL Shortener",

      tech: "Spring Boot + PostgreSQL",
      category: "Backend",

      description: "Generate short URLs with analytics.",

      github: "https://github.com/",

      live: "https://example.com",
    },
  ];

  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      selectCategory === "All" || project.category === selectCategory;

    const matchesSearch = project.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });
  const currentProjects = filteredProjects.slice(
    firstProjectIndex,
    lastProjectIndex,
  );
  const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);

  // const filteredProjects =
  //   selectCategory === "All"
  //     ? projects
  //     : projects.filter((project) => project.category == selectCategory);
  return (
    <div>
      <section className="projects-section" id="projects">
        <h1>Projects</h1>
        <input
          type="text"
          placeholder="Search projects..."
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="filter-buttons">
          <button onClick={() => handleFilter("All")}>All</button>
          <button onClick={() => setSelectCategory("Frontend")}>
            Frontend
          </button>
          <button onClick={() => handleFilter("Backend")}>Backend</button>
          <button onClick={() => setSelectCategory("Full Stack")}>
            Full Stack
          </button>
          <button onClick={() => handleFilter("Mobile")}>Mobile</button>
        </div>

        <div className="projects-grid">
          {loading ? (
            <div className="loader"></div>
          ) : error ? (
            <h2 className="error-text">Failed to load projects.</h2>
          ) : filteredProjects.length === 0 ? (
            <h2 className="empty-text">No projects found.</h2>
          ) : (
            filteredProjects.map((project, index) => (
              <ProjectCard
                key={index}
                title={project.title}
                tech={project.tech}
                description={project.description}
                github={project.github}
                live={project.live}
                onView={() => setSelectedProject(project)}
              />
            ))
          )}
        </div>
        <div className="pagination">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
          >
            Previous
          </button>

          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index}
              className={currentPage === index + 1 ? "active-page" : ""}
              onClick={() => setCurrentPage(index + 1)}
            >
              {index + 1}
            </button>
          ))}

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            Next
          </button>
        </div>
      </section>
      {selectedProject && (
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h1>{selectedProject.title}</h1>

            <h3>{selectedProject.tech}</h3>

            <p>{selectedProject.description}</p>

            <div className="modal-buttons project-buttons">
              <a href={selectedProject.github} target="_blank">
                <button>GitHub</button>
              </a>

              <a href={selectedProject.live} target="_blank">
                <button>Live Demo</button>
              </a>
            </div>

            <button
              className="close-btn"
              onClick={() => setSelectedProject(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
export default Projects;
