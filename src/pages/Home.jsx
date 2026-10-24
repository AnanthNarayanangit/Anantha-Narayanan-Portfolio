import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import PageTransition from "../components/PageTransition.jsx";
import SectionDivider from "../components/SectionDivider.jsx";
import Hero from "../components/Hero.jsx";
import About from "../components/About.jsx";
import Experience from "../components/Experience.jsx";
import Projects from "../components/Projects.jsx";
import Skills from "../components/Skills.jsx";
import Certifications from "../components/Certifications.jsx";
import Achievements from "../components/Achievements.jsx";
import Contact from "../components/Contact.jsx";

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace("#", "");
    const el = document.getElementById(id);
    if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: "smooth" }));
  }, [location.hash]);

  return (
    <PageTransition>
      <Hero />
      <SectionDivider number="001" />
      <About />
      <SectionDivider number="002" />
      <Experience />
      <SectionDivider number="003" />
      <Projects />
      <SectionDivider number="004" />
      <Skills />
      <SectionDivider number="005" />
      <Certifications />
      <SectionDivider number="006" />
      <Achievements />
      <SectionDivider number="007" />
      <Contact />
    </PageTransition>
  );
}
