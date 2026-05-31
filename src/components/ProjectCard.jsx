function ProjectCard({ title, tech, description, github, live, onView }) {
  return (
    <div className="project-card">
      <h2>{title}</h2>
      {/* <h4>{tech}</h4> */}
      {/* <p>{description}</p> */}

      <div className="project-buttons">
        {/* <a href={github} target="_blank">
          <button>GitHub</button>
        </a>
        <a href={live} target="_blank">
          <button>Live Demo</button>
        </a> */}
        <button onClick={onView}>View Project</button>
      </div>
    </div>
  );
}
export default ProjectCard;
