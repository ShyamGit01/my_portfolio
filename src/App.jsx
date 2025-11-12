import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import About from './components/About';
import Project from './components/Project';
import Experience from './components/Experience';

function App() {

  const [active, setActive] = useState('home');
  const heroRef = useRef(null);
  const projectRef = useRef(null);
  const experienceRef = useRef(null);
  const contactRef = useRef(null);

  useEffect(() => {
    const sections = [
      {name: 'home', ref: heroRef},
      {name: 'projects', ref: projectRef},
      {name: 'experience', ref: experienceRef},
      {name: 'contact', ref: contactRef}
    ];

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.dataset.section);
        }
      });
    }, {root:null, rootMargin: "0px",threshold: 0.5});

    sections.forEach((section) => {
      if (section.ref.current) {
        observer.observe(section.ref.current);
      }
    });

    return () => observer.disconnect()

  },[]);

const scrollTo = (ref) => {
  if (!ref && !ref.current) return;
      ref.current.scrollIntoView({behavior: 'smooth', block: 'start'});
  
}


  return (
    <div>
      <Navbar active={active} onNavigate={{
        home: () => scrollTo('home'),
        experience: () => scrollTo('experience'),
        projects: () => scrollTo('projects'),
        contact: () => scrollTo('contact')
      }} />

      <main>
        <section ref={heroRef} data-section="home">
          <About />
        </section>
        <section ref={projectRef} data-section="projects">
          <Project />
        </section>
        <section ref={experienceRef} data-section="experience">
          <Experience />
        </section>
        <section ref={contactRef} data-section="contact">
          <Contact />
        </section>
      </main>
      
    </div>
  )
}

export default App
