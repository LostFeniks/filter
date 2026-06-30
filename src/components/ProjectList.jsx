function ProjectList({ projects }) {
  return (
    <div className="project-list">
      {projects.map((project, index) => (
        <img
          key={index}
          src={project.img}
          alt=""
          className="project-item"
        />
      ))}
    </div>
  );
}

export default ProjectList;