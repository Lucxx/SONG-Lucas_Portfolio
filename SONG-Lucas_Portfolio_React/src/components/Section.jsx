// Bloc commun à toutes les sections : petit label + titre
export default function Section({ id, className = '', label, title, children }) {
    return (
        <section id={id} className={`section ${className}`.trim()}>
            <p className="section-label">{label}</p>
            <h2>{title}</h2>
            {children}
        </section>
    );
}
