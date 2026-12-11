import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Process from "./components/Process";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Contact from "./components/Contact";
import useTheme from "./hooks/useTheme";
import useReveal from "./hooks/useReveal";

export default function App() {
  const { theme, toggle } = useTheme();
  useReveal();

  return (
    <>
      <div className="bubbles" aria-hidden="true">
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i} className="bubble" />
        ))}
      </div>

      <Navbar theme={theme} onToggle={toggle} />

      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Projects />
        <Process />
        <Experience />
        <Education />
        <Contact />
      </main>
    </>
  );
}
