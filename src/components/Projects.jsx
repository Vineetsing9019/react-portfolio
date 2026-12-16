import { projects } from "../data";

function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="section-title">Projects</h2>
      <p className="muted">Live demos run on free servers, so the first load can take up to a minute.</p>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project card" key={project.name}>
            {/* lazy loading: the image loads only when it comes near the screen */}
            <img src={project.image} alt={project.name} loading="lazy" width="640" height="360" />
            <div className="project-body">
              <p className="eyebrow">{project.type}</p>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="tags">
                {project.tech.map((t) => <span key={t} className="tag">{t}</span>)}
              </div>
              <div className="project-links">
                <a href={project.live} target="_blank" rel="noreferrer">Live demo</a>
                <a href={project.code} target="_blank" rel="noreferrer">Source code</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
