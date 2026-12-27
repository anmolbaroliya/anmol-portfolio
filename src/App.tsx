import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import SkillsTree from "./components/SkillTree";
import Projects from "./components/Project";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

/** Application shell: owns the global theme and composes page sections. */
export default function App() {
  const [dark, setDark] = useState(true);

  return (
    <div className={`site ${dark ? "dark" : "light"}`}>
      <Header dark={dark} onToggleTheme={() => setDark((value) => !value)} />
      <main>
        <Hero />
        <About />
        <section className="section section-skills" id="skills">
          <div className="section-wrap">
            <SkillsTree />
          </div>
        </section>
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
