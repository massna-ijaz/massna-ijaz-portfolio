import About from './components/About.jsx';
import Background from './components/Background.jsx';
import Contact from './components/Contact.jsx';
import Hero from './components/Hero.jsx';
import Nav from './components/Nav.jsx';
import Projects from './components/Projects.jsx';
import Publication from './components/Publication.jsx';
import Research from './components/Research.jsx';
import { useNight } from './hooks.js';

export default function App() {
  const [night, toggle] = useNight();
  return (
    <>
      <a className="skip" href="#research">Skip to research</a>
      <Nav night={night} onToggle={toggle} />
      <main>
        <Hero night={night} />
        <Research />
        <Publication />
        <Projects />
        <Background />
        <About />
        <Contact />
      </main>
    </>
  );
}
