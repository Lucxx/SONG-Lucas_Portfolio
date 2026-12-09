import Section from './Section.jsx';
import { competences, realisations } from '../data/competencesBts.js';
import { TABLEAU_E5 } from '../data/docs.js';

export default function CompetencesBts({ onOpenPdf }) {
    return (
        <Section id="competences-bts" label="Tableau de synthèse" title="Compétences mises en œuvre">
            <div className="table-excel-container">
                <table className="tableau-final">
                    <thead>
                        <tr>
                            <th className="align-gauche">
                                Réalisations professionnelles <small>(intitulé et liste des documents et productions associés)</small>
                            </th>
                            <th className="align-gauche">Période</th>
                            {competences.map(c => (
                                <th key={c.title}>
                                    {c.title}
                                    <details>
                                        <summary>Détail</summary>
                                        <ul>
                                            {c.details.map(d => <li key={d}>{d}</li>)}
                                        </ul>
                                    </details>
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody>
                        {realisations.map((r, i) =>
                            r.group ? (
                                <tr className="groupe" key={i}>
                                    <td colSpan={competences.length + 2}>{r.group}</td>
                                </tr>
                            ) : (
                                <tr key={i}>
                                    <td className="col-titre">{r.title}</td>
                                    <td className="col-date">{r.date}</td>
                                    {competences.map((_, col) =>
                                        r.checks.includes(col)
                                            ? <td key={col} className="case-x" aria-label="Compétence mobilisée">X</td>
                                            : <td key={col}></td>
                                    )}
                                </tr>
                            )
                        )}
                    </tbody>
                </table>
            </div>

            <div className="doc-actions">
                <button type="button" className="btn primary" onClick={() => onOpenPdf(TABLEAU_E5)}>
                    Voir le tableau en PDF
                </button>
            </div>
        </Section>
    );
}
