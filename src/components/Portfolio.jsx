import { experience, projects, skillGroups } from "../data/portfolioData";
import Contact from "./Contact";
import Education from "./Education";
import Experience from "./Experience";
import Footer from "./Footer";
import Hero from "./Hero";
import Projects from "./Projects";
import SiteNav from "./SiteNav";
import Skills from "./Skills";
import "../styles/portfolio.css";

export default function Portfolio() {
  return (
    <div className="portfolio-root loaded">
      <div className="grid-bg" aria-hidden="true" />
      <SiteNav />
      <main>
        <Hero />
        <Projects projects={projects} />
        <Experience jobs={experience} />
        <Skills groups={skillGroups} />
        <Education />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}
