import { useState } from 'react';
import Section from './Section.jsx';
import Modal from './Modal.jsx';
import { veilles } from '../data/veilles.js';

function VeilleCard({ veille, onOpen }) {
    return (
        <article
            className="veille-card"
            onClick={e => {
                if (e.target.closest('a')) return;   // un lien de source s'ouvre normalement
                onOpen(veille);
            }}
        >
            <span className="project-status status-done">{veille.status}</span>
            <h3>{veille.title}</h3>
            <p className="veille-question">{veille.question}</p>

            <p className="veille-sources-title">Sources principales</p>
            <ul className="veille-sources">
                {veille.mainSources.map(s => (
                    <li key={s.href}>
                        <a href={s.href} target="_blank" rel="noopener">{s.label}</a>
                        <span>{s.date}</span>
                    </li>
                ))}
            </ul>

            <button type="button" className="btn secondary veille-open">Voir le détail</button>
        </article>
    );
}

function VeilleDetail({ veille }) {
    return (
        <>
            <h3 id="veille-dialog-title">{veille.title}</h3>
            <p className="veille-question">{veille.question}</p>

            <h4>Chiffres à retenir</h4>
            <div className="veille-stats">
                {veille.stats.map(s => (
                    <div key={s.value}>
                        <strong>{s.value}</strong>
                        <span>{s.text}</span>
                        <em>{s.source}</em>
                    </div>
                ))}
            </div>

            <h4>L’essentiel</h4>
            <ul className="veille-points">
                {veille.points.map(p => (
                    <li key={p.title}><strong>{p.title}</strong> {p.text}</li>
                ))}
            </ul>

            <div className="veille-conclusion">
                <h4>Ma conclusion</h4>
                <p>{veille.conclusion}</p>
                {veille.notes.map(n => <p className="veille-link" key={n}>{n}</p>)}
            </div>

            <h4>Sources</h4>
            <ul className="veille-source-list">
                {veille.sources.map(s => (
                    <li key={s.href}>
                        <span className="src-type">{s.type}</span>
                        <a href={s.href} target="_blank" rel="noopener">{s.label}</a>
                        {s.date && ` — ${s.date}`}
                    </li>
                ))}
            </ul>
        </>
    );
}

export default function Veilles() {
    const [active, setActive] = useState(null);

    return (
        <Section id="veilles" label="Veille informationnelle" title="Veilles technologiques">
            <p className="veille-intro">
                Deux sujets que je suis régulièrement. Pour chacun : la problématique, des sources officielles
                (Google, Apple, Microsoft, NIST, CNIL) et, au clic, les chiffres et l’essentiel à retenir.
            </p>

            <div className="veilles-grid">
                {veilles.map(v => <VeilleCard key={v.id} veille={v} onOpen={setActive} />)}
            </div>

            <Modal
                open={active !== null}
                onClose={() => setActive(null)}
                className="veille-dialog"
                aria-labelledby="veille-dialog-title"
            >
                <div className="veille-dialog-bar">
                    <span>{active?.status}</span>
                    <button type="button" className="theme-toggle" onClick={() => setActive(null)}>Fermer</button>
                </div>
                <div className="veille-dialog-body">
                    {active && <VeilleDetail key={active.id} veille={active} />}
                </div>
            </Modal>
        </Section>
    );
}
