import { NavLink } from "./SiteNav";
import Artwork from "./Artwork";
import { ArrowDownRight, Download } from "lucide-react";

export default function Hero() {
  return (
    <section id="top" className="hero wrap">
      <div className="intro">
        <div className="availability mono">Open to work · Pune, India</div>
        <h1 className="hero-name">Chintamani<br/>Shidli<span>.</span></h1>
        <p className="intro-role">Full Stack Developer</p>
        <p className="intro-copy">I build web applications with React, Laravel and MySQL. Over the last 1.5 years, I’ve worked on everything from database design to responsive interfaces.</p>
        <div className="cta-row">
          <NavLink className="btn btn-primary" section="projects">View work <ArrowDownRight size={16}/></NavLink>
          <a className="btn btn-ghost" href="/Chintamani_Shidli_Full_Stack_Developer.pdf" download>Resume <Download size={16}/></a>
          <NavLink className="intro-contact" section="contact">Get in touch ↗</NavLink>
        </div>
      </div>
      <Artwork />
    </section>
  );
}
