import Section from './Section.jsx';
import { missions, stats, achievements } from '../data/stage.js';

export default function Stage() {
    return (
        <Section id="stage" label="Expérience professionnelle" title="Stage chez METM">
            <div className="stage-card">
                <div>
                    <h3>Développeur Python / Automatisation e-commerce</h3>
                    <p className="date">27 Avril 2026 - 26 Juin 2026</p>
                </div>

                <p>
                    METM est une entreprise spécialisée dans le e-commerce qui fait du reconditionnement et revente de matériel informatique en ligne sur les places de marché internationales (Amazon, Cdiscount, Back Market, eBay).
                </p>

                <div className="missions">
                    {missions.map(m => <span key={m}>{m}</span>)}
                </div>
            </div>

            <div className="stats-grid">
                {stats.map(s => (
                    <div className="stat" key={s.label}>
                        <span className="stat-value">{s.value}</span>
                        <span className="stat-label">{s.label}</span>
                    </div>
                ))}
            </div>

            <div className="achievements">
                {achievements.map((a, i) => (
                    <div className="achievement" key={a.title}>
                        <span className="achievement-num">{String(i + 1).padStart(2, '0')}</span>
                        <div>
                            <h4>{a.title}</h4>
                            <p>{a.text}</p>
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
}
