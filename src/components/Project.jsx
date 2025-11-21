import { projectShowcase } from '../data/projects';

const Projects = () => (
  <div>
    <p className="section-label">Projects</p>
    <h2 className="section-title">
      Selected work blending interaction design, data visualization, and frontend craft.
    </h2>
    <div className="project-grid">
      {projectShowcase.map((project) => (
        <article key={project.name} className="project-card">
          <div className="project-card__badge">{project.highlight}</div>
          <header className="project-card__header">
            <h3>{project.name}</h3>
            <div className="project-card__stack">
              {project.stack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </header>
          <p className="project-card__description">{project.description}</p>
          <div className="project-card__links">
            {project.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : '_self'}
                rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
              >
                {link.label}
              </a>
            ))}
          </div>
        </article>
      ))}
    </div>
  </div>
);

export default Projects;
