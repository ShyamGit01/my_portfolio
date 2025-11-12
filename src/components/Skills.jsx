import { skillGroups } from '../data/skills';

const Skills = () => (
  <div>
    <p className="section-label">Skills</p>
    <h2 className="section-title">
      A versatile toolkit for building responsive, accessible, and performant products.
    </h2>
    <p className="section-subtitle">
      I love pairing product sense with technical rigor—these are the tools and platforms I reach for most.
    </p>
    <div className="skills-grid">
      {skillGroups.map((group) => (
        <section key={group.label} className="skill-group">
          <h3>{group.label}</h3>
          <div className="skill-group__tags">
            {group.items.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </section>
      ))}
    </div>
  </div>
);

export default Skills;

