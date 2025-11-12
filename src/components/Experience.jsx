import { experienceEntries } from '../data/experience';

const Experience = () => (
  <div>
    <p className="section-label">Experience</p>
    <h2 className="section-title">
      I’ve helped ship and scale products for fast-moving startups and enterprise teams.
    </h2>
    <div className="experience-list">
      {experienceEntries.map((item) => (
        <article key={item.company} className="experience-card">
          <header className="experience-card__header">
            <div>
              <h3>{item.role}</h3>
              <p>{item.company}</p>
            </div>
            <span>{item.dates}</span>
          </header>
          <ul className="experience-card__bullets">
            {item.achievements.map((achievement) => (
              <li key={achievement}>{achievement}</li>
            ))}
          </ul>
          <div className="experience-card__stack">
            {item.stack.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </article>
      ))}
    </div>
  </div>
);

export default Experience;
