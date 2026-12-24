import About from './components/About';
import Background from './components/Background';
import Contact from './components/Contact';
import Experience from './components/Experience';
import Hero from './components/Hero';
import Nav from './components/Nav';
import OpenSource from './components/OpenSource';
import Projects from './components/Projects';

export default function App() {
  return (
    <>
      <Background />
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <OpenSource />
        <Contact />
      </main>
      <footer>Javan Poirier {__BUILD_DATE__.slice(0, 4)}</footer>
    </>
  );
}
