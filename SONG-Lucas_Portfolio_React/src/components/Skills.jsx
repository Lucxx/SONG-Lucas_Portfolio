import Section from './Section.jsx';

const skills = ['Python', 'PHP', 'JavaScript', 'Java', 'MySQL', 'HTML / CSS', 'Amazon SP-API', 'API REST', 'Git / GitLab'];

export default function Skills() {
    return (
        <Section id="competences" label="Savoir-faire" title="Compétences">
            <div className="skills-grid">
                {skills.map(s => <div className="skill" key={s}>{s}</div>)}
            </div>
        </Section>
    );
}
