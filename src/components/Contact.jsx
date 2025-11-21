import { contactLinks } from '../data/contact';

const Contact = () => (
  <div className="contact-section">
    <div className="contact-content">
      <p className="section-label">Contact</p>
      <h2 className="section-title">Let’s collaborate on your next product initiative.</h2>
      <p className="section-subtitle">
        Have an interesting idea, brief, or role in mind? I’m available for freelance engagements and full-time
        opportunities. Drop me a note and I’ll get back within 48 hours.
      </p>
      <div className="contact-links">
        {contactLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.href.startsWith('http') ? '_blank' : '_self'}
            rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
            className={`contact-link contact-link--${link.accent}`}
          >
            <span>{link.label}</span>
            <strong>{link.value}</strong>
          </a>
        ))}
      </div>
    </div>
    <footer className="contact-footer">
      &copy; {new Date().getFullYear()} Shyama Sundar Swain &middot; Crafted with care in Odisha, India
    </footer>
  </div>
);

export default Contact;

