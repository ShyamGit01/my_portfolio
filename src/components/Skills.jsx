const Skills = () => {
  const skills = [
    { label: 'Languages', items: ['TypeScript', 'JavaScript (ESNext)', 'HTML', 'CSS / Sass'] },
    { label: 'Frameworks', items: ['React', 'Next.js', 'Remix', 'Node.js'] },
    { label: 'UI & Tooling', items: ['Tailwind CSS', 'Framer Motion', 'Storybook', 'Radix UI'] },
    { label: 'Quality', items: ['Jest', 'React Testing Library', 'Playwright', 'GitHub Actions'] },
  ];

  return (
    <div>
      <p style={{ fontSize: 15, letterSpacing: 1.5, color: '#2563eb', textTransform: 'uppercase', fontWeight: 700 }}>
        Skills
      </p>
      <h2 style={{ margin: '12px 0 32px', fontSize: 28, lineHeight: 1.3 }}>
        A versatile toolkit for building responsive, accessible, and performant products.
      </h2>
      <div style={{ display: 'grid', gap: 24 }}>
        {skills.map((group) => (
          <section
            key={group.label}
            style={{
              padding: 24,
              borderRadius: 16,
              background: '#f1f5f9',
              border: '1px solid rgba(148, 163, 184, 0.4)',
            }}
          >
            <h3 style={{ margin: '0 0 12px', fontSize: 18 }}>{group.label}</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              {group.items.map((item) => (
                <span
                  key={item}
                  style={{
                    padding: '8px 14px',
                    borderRadius: 999,
                    background: '#e2e8f0',
                    color: '#1e293b',
                    fontSize: 14,
                    fontWeight: 600,
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default Skills;

