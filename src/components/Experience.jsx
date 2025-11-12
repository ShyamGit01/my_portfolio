const Experience = () => (
  <div>
    <p style={{ fontSize: 15, letterSpacing: 1.5, color: '#2563eb', textTransform: 'uppercase', fontWeight: 700 }}>
      Experience
    </p>
    <h2 style={{ margin: '12px 0 32px', fontSize: 28, lineHeight: 1.3 }}>
      I’ve helped ship and scale products for fast-moving startups and enterprise teams.
    </h2>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {[
        {
          company: 'Aurora Analytics',
          role: 'Lead Frontend Engineer',
          dates: '2023 — Present',
          summary:
            'Leading the UI architecture for a multi-tenant analytics platform used by 30k+ operators worldwide. Built a reusable component library and accessibility guidelines adopted across teams.',
        },
        {
          company: 'Pulse Labs',
          role: 'Senior Software Engineer',
          dates: '2020 — 2023',
          summary:
            'Owned the real-time collaboration surface, launching features like multi-cursor presence and offline-first syncing. Reduced bundle size by 42% through code splitting and smarter caching.',
        },
        {
          company: 'Northbound Studio',
          role: 'Frontend Engineer',
          dates: '2018 — 2020',
          summary:
            'Shipped dozens of marketing websites and internal tools for clients. Introduced automated testing workflows and Storybook-driven development to improve reliability.',
        },
      ].map((item) => (
        <article
          key={item.company}
          style={{
            borderRadius: 16,
            padding: 24,
            background: '#f1f5f9',
            border: '1px solid rgba(148, 163, 184, 0.4)',
          }}
        >
          <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
            <div>
              <h3 style={{ margin: 0 }}>{item.role}</h3>
              <p style={{ margin: '4px 0', color: '#475569' }}>{item.company}</p>
            </div>
            <span style={{ fontSize: 14, color: '#64748b' }}>{item.dates}</span>
          </header>
          <p style={{ margin: 0, color: '#475569', fontSize: 16 }}>{item.summary}</p>
        </article>
      ))}
    </div>
  </div>
);

export default Experience;
