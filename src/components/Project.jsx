const Projects = () => {
  const items = [
    {
      name: 'Atlas Design System',
      description:
        'A component system powering 6 product teams. Includes theming, accessibility primitives, and Figma + code parity.',
      links: [
        { label: 'Case study', href: '#' },
        { label: 'Storybook', href: '#' },
      ],
    },
    {
      name: 'Forecast',
      description:
        'Interactive data storytelling hub for climate researchers. Delivered dynamic visualizations and narrative-driven layouts.',
      links: [
        { label: 'Live site', href: '#' },
      ],
    },
    {
      name: 'Signall AI',
      description:
        'Built a real-time alerting cockpit with WebSocket-powered dashboards and advanced filtering for analysts.',
      links: [
        { label: 'Product tour', href: '#' },
      ],
    },
  ];

  return (
    <div>
      <p style={{ fontSize: 15, letterSpacing: 1.5, color: '#2563eb', textTransform: 'uppercase', fontWeight: 700 }}>
        Projects
      </p>
      <h2 style={{ margin: '12px 0 32px', fontSize: 28, lineHeight: 1.3 }}>
        Selected work that combines interaction design, data visualization, and frontend craft.
      </h2>
      <div style={{ display: 'grid', gap: 24 }}>
        {items.map((project) => (
          <article
            key={project.name}
            style={{
              padding: 24,
              borderRadius: 18,
              border: '1px solid rgba(148, 163, 184, 0.4)',
              background: '#ffffff',
              boxShadow: '0 12px 30px rgba(15, 23, 42, 0.08)',
            }}
          >
            <h3 style={{ margin: '0 0 12px', fontSize: 22 }}>{project.name}</h3>
            <p style={{ margin: '0 0 16px', color: '#475569', fontSize: 17 }}>{project.description}</p>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              {project.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  style={{
                    padding: '10px 16px',
                    borderRadius: 999,
                    background: '#1d4ed8',
                    color: '#ffffff',
                    textDecoration: 'none',
                    fontSize: 14,
                    fontWeight: 600,
                  }}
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
};

export default Projects;
