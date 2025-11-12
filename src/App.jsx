import { useEffect, useMemo, useRef, useState } from 'react';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Project';
import Contact from './components/Contact';

const App = () => {
  const contentRef = useRef(null);
  const aboutRef = useRef(null);
  const experienceRef = useRef(null);
  const skillsRef = useRef(null);
  const projectsRef = useRef(null);
  const contactRef = useRef(null);

  const sections = useMemo(
    () => [
      { id: 'about', label: 'About', ref: aboutRef, Component: About },
      { id: 'experience', label: 'Experience', ref: experienceRef, Component: Experience },
      { id: 'skills', label: 'Skills', ref: skillsRef, Component: Skills },
      { id: 'projects', label: 'Projects', ref: projectsRef, Component: Projects },
      { id: 'contact', label: 'Contact', ref: contactRef, Component: Contact },
    ],
    [aboutRef, experienceRef, skillsRef, projectsRef, contactRef],
  );

  const [activeSection, setActiveSection] = useState(sections[0]?.id ?? 'about');

  useEffect(() => {
    if (!contentRef.current) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Number(a.target.dataset.index ?? 0) - Number(b.target.dataset.index ?? 0),
          );

        if (visible.length > 0) {
          const nextActive = visible[0].target.id;
          setActiveSection((prev) => (prev === nextActive ? prev : nextActive));
        }
      },
      {
        root: contentRef.current,
        threshold: 0.55,
        rootMargin: '0px 0px -20% 0px',
      },
    );

    sections.forEach(({ ref }) => {
      if (ref.current) {
        observer.observe(ref.current);
      }
    });

    return () => observer.disconnect();
  }, [sections]);

  const handleNavigate = (id) => {
    const target = sections.find((section) => section.id === id)?.ref.current;
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <div className="sidebar-heading">
          <h1>Shyam Kumar</h1>
          <p>Frontend Engineer · Product Design Partner</p>
        </div>
        <nav className="sidebar-nav" aria-label="Section navigation">
          {sections.map((section, index) => (
            <button
              key={section.id}
              type="button"
              aria-current={activeSection === section.id ? 'true' : 'false'}
              onClick={() => handleNavigate(section.id)}
            >
              <span style={{ opacity: 0.6, marginRight: 12 }}>
                {String(index + 1).padStart(2, '0')}
              </span>
              {section.label}
            </button>
          ))}
        </nav>
        <div className="sidebar-footer">
          Available for freelance partnerships starting January 2026.
        </div>
      </aside>

      <main className="app-content" ref={contentRef}>
        {sections.map((section, index) => (
          <section
            key={section.id}
            id={section.id}
            ref={section.ref}
            className="app-section"
            data-index={index}
          >
            <section.Component />
          </section>
        ))}
      </main>
    </div>
  );
};

export default App;
