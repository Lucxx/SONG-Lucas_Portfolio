import { CV } from '../data/docs.js';

// Planètes du système orbital : position, taille, couleur et étiquette
const planets = [
    { cx: 215, cy: 331, r: 7, color: 'var(--accent)', label: 'PHP', lx: 142, ly: 360 },
    { cx: 423, cy: 214, r: 9, color: 'var(--cyan)', label: 'Python', lx: 440, ly: 206 },
    { cx: 114, cy: 193, r: 8, color: 'var(--accent)', label: 'MySQL', lx: 60, ly: 176 },
    { cx: 438, cy: 465, r: 8, color: 'var(--cyan)', label: 'JavaScript', lx: 452, ly: 472 },
    { cx: 440, cy: 58, r: 6, color: 'var(--accent)', label: 'API REST', lx: 454, ly: 52 },
];

export default function Hero({ onOpenPdf }) {
    return (
        <section id="accueil" className="hero">
            <div className="hero-content">
                <h1>Lucas<br /><span>SONG</span></h1>
                <p className="hero-subtitle">Développeur Full-stack</p>
                <p className="hero-text">
                    Étudiant en BTS SIO SLAM, je développe des applications web,
                    des outils d'automatisation et des solutions connectées à des API.
                </p>

                <div className="hero-buttons">
                    <a href="#projets" className="btn primary">Voir mes projets</a>
                    <a href="#contact" className="btn secondary">Me contacter</a>
                </div>

                <div className="hero-buttons docs">
                    <button type="button" className="btn secondary" onClick={() => onOpenPdf(CV)}>Voir mon CV</button>
                    <a href={CV.src} className="btn secondary" download="CV_Lucas_Song.pdf">Télécharger mon CV</a>
                </div>

                <div className="socials">
                    <a href="https://www.linkedin.com/in/lucas-song-34a686399/" target="_blank" rel="noopener">LinkedIn</a>
                    <a href="https://github.com/Lucxx" target="_blank" rel="noopener">GitHub</a>
                </div>
            </div>

            <svg className="hero-orbit" viewBox="0 0 600 600" role="img"
                 aria-label="Système orbital : PHP, Python, MySQL, JavaScript et API REST autour d'un soleil">
                <defs>
                    <radialGradient id="sun">
                        <stop offset="0" style={{ stopColor: '#fff3d6' }} />
                        <stop offset="0.4" style={{ stopColor: 'var(--accent)' }} />
                        <stop offset="1" style={{ stopColor: 'var(--accent)', stopOpacity: 0 }} />
                    </radialGradient>
                </defs>
                <circle className="orb-ring" cx="300" cy="300" r="90" />
                <circle className="orb-ring orb-dash" cx="300" cy="300" r="150" />
                <circle className="orb-ring" cx="300" cy="300" r="215" />
                <circle className="orb-ring orb-dash" cx="300" cy="300" r="280" />
                <path className="orb-tick" d="M300 8v22M300 570v22M8 300h22M570 300h22" />
                <circle cx="300" cy="300" r="64" fill="url(#sun)" />
                <circle cx="300" cy="300" r="14" fill="#fff3d6" />
                {planets.map(p => (
                    <g key={p.label}>
                        <circle cx={p.cx} cy={p.cy} r={p.r} style={{ fill: p.color }} />
                        <text className="orb-label" x={p.lx} y={p.ly}>{p.label}</text>
                    </g>
                ))}
            </svg>
        </section>
    );
}
