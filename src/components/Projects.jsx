import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";

export default function Projects({ projects }) {
  return (
    <section id="projects" className="section-pad wrap">
      <SectionHeading title="Projects" />
      {projects.map((project) => (
        <article className="project" key={project.name}>
          <div className="project-top">
            <h3 className="project-name">{project.name}</h3>
            <a className="project-url mono" href={`https://${project.url}`} target="_blank" rel="noreferrer">
              {project.url} <ArrowUpRight size={12} />
            </a>
          </div>

          <a className="project-preview" href={`https://${project.url}`} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} in a new tab`}>
            <span>Visit {project.name} ↗</span>
            <img loading="lazy" decoding="async" referrerPolicy="no-referrer"
              src={project.screenshot || `https://image.thum.io/get/width/1200/crop/675/noanimate/https://${project.url}/`}
              alt={project.screenshotAlt || `${project.name} homepage`} onError={event => event.currentTarget.remove()} />
          </a>
          <p className="project-desc">{project.description}</p>

          {project.details?.length > 0 && (
            <ul className="project-details">
              {project.details.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}

          <div className="stack-row">
            {project.stack.map((technology) => <span className="tag mono" key={technology}>{technology}</span>)}
          </div>
        </article>
      ))}
    </section>
  );
}
