import useTheme from '../hooks/useTheme.js';

const links = [
    { href: '#accueil', label: 'Accueil' },
    { href: '#about', label: 'À propos' },
    { href: '#stage', label: 'Stage' },
    { href: '#projets', label: 'Projets' },
    { href: '#competences-bts', label: 'Compétences BTS' },
    { href: '#veilles', label: 'Veilles' },
    { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
    const [theme, toggleTheme] = useTheme();

    return (
        <header className="navbar">
            <a href="#accueil" className="logo">Portfolio</a>

            <nav>
                {links.map(l => <a key={l.href} href={l.href}>{l.label}</a>)}
            </nav>

            <button
                type="button"
                className="theme-toggle"
                aria-label="Changer de thème"
                title="Changer de thème"
                onClick={toggleTheme}
            >
                {theme === 'light' ? 'Sombre' : 'Clair'}
            </button>
        </header>
    );
}
