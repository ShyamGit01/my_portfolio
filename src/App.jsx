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
      { id: 'contact', label: 'Contact', ref: contactRef, Component: Contact, className: 'app-section--contact' },
    ],
    [aboutRef, experienceRef, skillsRef, projectsRef, contactRef],
  );

  const [activeSection, setActiveSection] = useState(sections[0]?.id ?? 'about');
  const [navOpen, setNavOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    const stored = localStorage.getItem('portfolio-theme') ?? 'dark';
    const resolved =
      stored === 'system'
        ? window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light'
        : stored;
    document.documentElement.dataset.theme = resolved;
    return stored;
  });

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

  useEffect(() => {
    const media = window.matchMedia('(max-width: 960px)');
    const handleChange = (event) => {
      if (!event.matches) {
        setNavOpen(false);
      }
    };
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setNavOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const handlePointerMove = (event) => {
      const root = document.documentElement;
      root.style.setProperty('--cursor-x', `${event.clientX}px`);
      root.style.setProperty('--cursor-y', `${event.clientY}px`);
    };

    window.addEventListener('pointermove', handlePointerMove);
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const applyTheme = (mode) => {
      const resolved =
        mode === 'system'
          ? window.matchMedia('(prefers-color-scheme: dark)').matches
            ? 'dark'
            : 'light'
          : mode;
      root.dataset.theme = resolved;
    };

    applyTheme(theme);

    if (theme === 'system') {
      const mql = window.matchMedia('(prefers-color-scheme: dark)');
      const listener = () => applyTheme('system');
      mql.addEventListener('change', listener);
      return () => mql.removeEventListener('change', listener);
    }

    return undefined;
  }, [theme]);

  const handleThemeChange = (mode) => {
    setTheme(mode);
    localStorage.setItem('portfolio-theme', mode);
  };

  const handleNavigate = (id) => {
    const target = sections.find((section) => section.id === id)?.ref.current;
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setNavOpen(false);
    }
  };

  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <div className="theme-toggle" role="group" aria-label="Theme toggle">
          {['light', 'dark'].map((mode) => (
            <button
              key={mode}
              type="button"
              className={theme === mode ? 'theme-toggle__option theme-toggle__option--active' : 'theme-toggle__option'}
              onClick={() => handleThemeChange(mode)}
              aria-pressed={theme === mode}
            >
              <span aria-hidden="true">
                {mode === 'light' ? '☀️' : mode === 'dark' ? '🌙' : '🌓'}
              </span>
              <span className="theme-toggle__label">{mode}</span>
            </button>
          ))}
        </div>
        <button
          type="button"
          className={navOpen ? 'sidebar-burger sidebar-burger--open' : 'sidebar-burger'}
          aria-expanded={navOpen}
          aria-controls="sidebar-navigation"
          onClick={() => setNavOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
        <div className="sidebar-heading">
          <div className="sidebar-headline">
            <h1>Shyama Sundar Swain</h1>
            <p>Frontend Engineer · Product Design Partner</p>
          </div>
          <div className="sidebar-socials" aria-label="Social links">
            <a href="https://github.com/shyamcodes" target="_blank" rel="noreferrer" aria-label="GitHub">
              <svg viewBox="0 0 24 24" role="img">
                <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.94c.58.12.79-.25.79-.56v-2c-3.2.7-3.87-1.36-3.87-1.36-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.79 2.73 1.27 3.4.97.1-.76.41-1.27.75-1.56-2.55-.28-5.24-1.27-5.24-5.65 0-1.25.45-2.27 1.2-3.07-.12-.29-.52-1.44.12-3 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.65 1.56.25 2.71.13 3 .75.8 1.2 1.82 1.2 3.07 0 4.39-2.7 5.36-5.26 5.63.42.36.8 1.07.8 2.16v3.2c0 .31.2.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
            </a>
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" role="img">
                <path d="M20.45 20.45h-3.56v-5.01c0-1.2-.03-2.75-1.68-2.75-1.68 0-1.94 1.31-1.94 2.66v5.1H9.7V9.56h3.42v1.48h.05c.48-.9 1.66-1.85 3.42-1.85 3.65 0 4.33 2.4 4.33 5.52v5.74ZM5.34 8.08a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9.56h3.56v10.89ZM22.23 0H1.77C.79 0 0 .77 0 1.71v20.58C0 23.28.78 24 1.77 24h20.46c.97 0 1.77-.72 1.77-1.71V1.7C24 .77 23.22 0 22.23 0Z" />
              </svg>
            </a>
            <a href="https://www.npmjs.com/~shyam" target="_blank" rel="noreferrer" aria-label="npm">
              <svg viewBox="0 0 780 250" role="img">
                <path d="M0 0v215h215V35h105v180h105V35h140v180h105V0Z" fill="currentColor" />
                <path d="M70 70h75v110H70Zm210 0h75v110h-45V105h-30Zm245 0h75v110h-45V105h-30Z" fill="#020617" />
              </svg>
            </a>
            <a href="mailto:hello@shyam.dev" aria-label="Email">
              <svg viewBox="0 0 24 24" role="img">
                <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm8 7 8-5H4l8 5Zm0 2-8-5v8h16v-8l-8 5Z" />
              </svg>
            </a>
          </div>
        </div>
        <nav
          className={`sidebar-nav${navOpen ? ' sidebar-nav--open' : ''}`}
          aria-label="Section navigation"
          id="sidebar-navigation"
        >
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              aria-current={activeSection === section.id ? 'true' : 'false'}
              onClick={() => handleNavigate(section.id)}
            >
              {section.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="app-content" ref={contentRef}>
        {sections.map((section, index) => (
          <section
            key={section.id}
            id={section.id}
            ref={section.ref}
            className={`app-section${section.className ? ` ${section.className}` : ''}`}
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
