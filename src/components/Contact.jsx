const Contact = () => (
  <div>
    <p style={{ fontSize: 15, letterSpacing: 1.5, color: '#2563eb', textTransform: 'uppercase', fontWeight: 700 }}>
      Contact
    </p>
    <h2 style={{ margin: '12px 0 24px', fontSize: 28, lineHeight: 1.3 }}>
      Let’s collaborate on your next product initiative.
    </h2>
    <p style={{ marginBottom: 20, fontSize: 18, color: '#475569' }}>
      Have an interesting idea, brief, or role in mind? I’m available for freelance engagements and full-time opportunities.
      Drop me a note and I’ll get back within 48 hours.
    </p>
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        flexWrap: 'wrap',
        fontSize: 18,
      }}
    >
      <a
        href="mailto:hello@shyam.dev"
        style={{
          padding: '12px 20px',
          borderRadius: 999,
          background: '#1d4ed8',
          color: '#ffffff',
          textDecoration: 'none',
          fontWeight: 600,
        }}
      >
        hello@shyam.dev
      </a>
      <a
        href="https://www.linkedin.com"
        target="_blank"
        rel="noreferrer"
        style={{
          color: '#1d4ed8',
          fontWeight: 600,
          textDecoration: 'none',
        }}
      >
        LinkedIn
      </a>
      <a
        href="https://github.com"
        target="_blank"
        rel="noreferrer"
        style={{
          color: '#1d4ed8',
          fontWeight: 600,
          textDecoration: 'none',
        }}
      >
        GitHub
      </a>
    </div>
  </div>
);

export default Contact;

