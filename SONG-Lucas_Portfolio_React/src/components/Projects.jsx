import Section from './Section.jsx';
import { projects } from '../data/projects.js';

function ProjectCard({ project }) {
    const { icon, image, status, title, description, features, tags } = project;

    return (
        <article className="project-card">
            <span className="project-icon">{icon}</span>
            {image && (
                <figure className="project-shot">
                    <img src={image.src} width={image.width} height={image.height} loading="lazy" alt={image.alt} />
                </figure>
            )}
            <span className="project-status status-done">{status}</span>
            <h3>{title}</h3>
            <p>{description}</p>
            <ul>
                {features.map(f => <li key={f}>{f}</li>)}
            </ul>
            <div className="project-tags">
                {tags.map(t => <span key={t}>{t}</span>)}
            </div>
        </article>
    );
}

export default function Projects() {
    return (
        <Section id="projets" label="Réalisations" title="Mes projets">
            <div className="projects-grid">
                {projects.map(p => <ProjectCard key={p.title} project={p} />)}
            </div>
        </Section>
    );
}
